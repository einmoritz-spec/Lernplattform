/* Greifvögel in 3D mit eigenem Modell je Art (gebaut in tools/greif3d, eine Datei je Art in tools/greif3d/arten). WebGL 2, ohne Fremdbibliothek.
     Greif3d.bild(gl, bin)     → B: B.zeichne(h, kam, ziel) zeichnet eine Haltung, B.gelenke(h) rechnet nur
     Greif3d.haltung()         die Ruhehaltung, jede Bewegung ist eine Zahl
   Alles Artspezifische steht im Kopf der Modelldatei (art): Gelenke (SK), Flügelfedern (fl), Schwanz (sw), Farben und Muster als Schattierer-Stücke (glsl),
   Beine (bein), Rumpfform (form), Verhalten (vh, liest js/greif3d-leben.js). Hier steht nichts, was nur für eine Art gilt.
   Jede Schwungfeder, Decke und Steuerfeder hängt an Oberarm, Unterarm oder Hand und hat eine gefaltete und eine offene Lage.
   Einheiten: „Bauplan-cm“, der Vogel ist immer rund 54 Einheiten lang (art.g = echte Länge / 54). Blick +x, oben +y, rechte Seite +z. */
globalThis.Greif3d = (() => {
"use strict";
const { sin, cos, min, max, abs, PI, sqrt, hypot, floor, pow, sign } = Math;
const klemm = (x, a = 0, b = 1) => min(b, max(a, x)), mi = (a, b, t) => a + (b - a) * t, auf = (a, b, x) => { x = klemm((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const v = { p: (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s], m: (a, s) => [a[0] * s, a[1] * s, a[2] * s], k: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], x: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l: a => hypot(a[0], a[1], a[2]), e: a => { const l = hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, mi: (a, b, t) => [mi(a[0], b[0], t), mi(a[1], b[1], t), mi(a[2], b[2], t)] };
const q = { a: (x, y, z, w) => { const s = sin(w / 2); return [x * s, y * s, z * s, cos(w / 2)]; }, mal: (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]], inv: a => [-a[0], -a[1], -a[2], a[3]], dreh: (a, p) => { const c = [a[1] * p[2] - a[2] * p[1] + a[3] * p[0], a[2] * p[0] - a[0] * p[2] + a[3] * p[1], a[0] * p[1] - a[1] * p[0] + a[3] * p[2]]; return [p[0] + 2 * (a[1] * c[2] - a[2] * c[1]), p[1] + 2 * (a[2] * c[0] - a[0] * c[2]), p[2] + 2 * (a[0] * c[1] - a[1] * c[0])]; }, von: (a, b) => { const c = v.x(a, b), w = 1 + v.k(a, b), l = hypot(c[0], c[1], c[2], w) || 1; return [c[0] / l, c[1] / l, c[2] / l, w / l]; } };
const M = { mal: (a, b) => { const r = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) r[i * 4 + j] = a[j] * b[i * 4] + a[4 + j] * b[i * 4 + 1] + a[8 + j] * b[i * 4 + 2] + a[12 + j] * b[i * 4 + 3]; return r; }, blick: (o, z, u = [0, 1, 0]) => { const f = v.e(v.p(z, o, -1)), s = v.e(v.x(f, u)), w = v.x(s, f); return new Float32Array([s[0], w[0], -f[0], 0, s[1], w[1], -f[1], 0, s[2], w[2], -f[2], 0, -v.k(s, o), -v.k(w, o), v.k(f, o), 1]); }, linse: (fov, a, n, f) => { const t = 1 / Math.tan(fov / 2); return new Float32Array([t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); }, flach: (r, n, f) => new Float32Array([1 / r, 0, 0, 0, 0, 1 / r, 0, 0, 0, 0, -2 / (f - n), 0, 0, 0, -(f + n) / (f - n), 1]) };
/* Starre Lage: Drehung r, Ort t. p → r·p + t */
const L = { mal: (A, B) => ({ r: q.mal(A.r, B.r), t: v.p(q.dreh(A.r, B.t), A.t) }), pkt: (A, p) => v.p(q.dreh(A.r, p), A.t), um: (r, m, o = [0, 0, 0]) => ({ r, t: v.p(v.p(m, q.dreh(r, m), -1), o) }) };

/* ---------- Haltung ---------- */
const haltung = () => ({
  x: 0, y: 0, z: 0, dreh: 0,       // Standort und Blickrichtung
  nick: 0, roll: 0, duck: 0,       // Rumpf: + Brust hoch, Seitneigung, + tiefer (cm)
  kd: 0, kn: 0, kr: 0,             // Kopf gegenüber der Standrichtung: drehen, + heben, schräg legen
  kw: 0,                           // Kopf zuletzt um die Längsachse x wenden: so blickt ein Specht am Stamm zur Seite (+ nach links)
  hv: 0, hh: 0, hs: 0,             // Kopf im Rumpfmaß verschieben: vor, hoch, zur Seite (cm)
  schnabel: 0, lid: 0, kehle: 0,   // Schnabel offen (Bogenmaß), Lid zu 0 bis 1, Kehle gebläht
  plust: 0, atem: 0, wind: [0, 0, 0],
  hals: 0,                         // 1: Hals nach vorn gestreckt (nur Arten mit form.halsFlug), im Flug von selbst
  schwanz: 0, schwanzs: 0, faecher: 0, // Schwanz heben, seitlich, 0 zu bis 1 ganz gefächert
  fl: 0, fr: 0,                    // Flügel links und rechts: 0 angelegt, 1 offen
  al: 0, ar: 0, hl: 0, hr: 0,      // Arm und Hand gegen die Waagerechte (Bogenmaß, + nach oben)
  vl: 0, vr: 0, pl: 0, pr: 0,      // Verwindung (+ Vorderkante hoch), Pfeilung (+ Hand nach hinten)
  last: 0,                         // Durchbiegung der Schwungfedern nach oben
  haengt: [0, 0],                  // angelegter Flügel hängt (0 bis 1)
  flug: 0,                         // 1: Beine angezogen, Hals gestreckt
  schlank: 0,                      // 1: Gefieder glatt angelegt, Rumpf gestreckt wie im Flug
  fuss: null                       // zwei Fußpunkte [x, y, z, Richtung, Griff 0 bis 1, Fänge vor 0 bis 1]
});

/* ---------- Flügel: jede Feder mit gefalteter Lage auf der Körperseite und offener Lage in der Flügelfläche ----------
   gefaltet: u nach hinten entlang der Flügelachse, w quer nach oben, beides cm auf der Hülle, h Höhe darüber
   offen:    X nach hinten, Y nach außen ab Schulter, Winkel phi (0 = nach hinten, 90 = nach außen)
   Die Federlisten baut die Art-Datei (tools/greif3d/arten), sie stehen in art.fl. Die Hülle braucht es auch hier. */
const G = PI / 180;
const tafel = (T, x) => { if (x <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (x <= T[i][0]) return mi(T[i - 1][1], T[i][1], auf(0, 1, (x - T[i - 1][0]) / (T[i][0] - T[i - 1][0])) * .35 + .65 * (x - T[i - 1][0]) / (T[i][0] - T[i - 1][0])); return T[T.length - 1][1]; };
/* Hülle des angelegten Flügels: HM Mitte, HH halbe Höhe und HB halbe Breite entlang der Achse. Vorn (u unter 0) taucht sie in den Rumpf */
function huellen({ ACHSE0, AD, AN, HM, HH, HB }) {
  const huelle = (u, w, h) => { const m = tafel(HM, u), H = tafel(HH, u), B = tafel(HB, u), a = klemm((w - m) / ((H + B) * .5), -.95, 1.5), s = sin(a), c = cos(a), y = m + s * (H + h), z = c * (B + h); return [ACHSE0[0] + AD[0] * u + AN[0] * y, ACHSE0[1] + AD[1] * u + AN[1] * y, z]; };
  return { huelle, quer: (u, a) => tafel(HM, u) + a * (tafel(HH, u) + tafel(HB, u)) * .5 };
}
const FW = 20;
/* Maße des offenen Flügels, die eine Art in art.fl.p ändern kann: schulter [entlang, quer, seitlich] Ansatz der offenen Fläche,
   hand [x, y] Handgelenk, wink Übergang Arm zu Hand, knick wo die Hand einklappt, hd ab wo Federn zur Hand zählen, wende, twist, NY Länge des Arm- und Handzugs */
const FP = { schulter: [2.2, 3.4, 4.1], hand: [-2, 19.5], wink: [12, 25], knick: [17.5, 20.5], hd: 19.8, wende: [10, 22], twist: 26, NY: 30, faltX: [2.2, 2.5] };

/* ---------- Schattierer ---------- */
const FARBE = `vec3 lin(vec3 c){return c*c*(c*.305306+.682171)+c*.0125229;}float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ra1(float x,float s){float i=floor(x),f=x-i;return mix(hs(vec2(i,s)),hs(vec2(i+1.,s)),f*f*(3.-2.*f));}`;
/* form: der Rumpf wird quer zu seiner Achse schmaler oder flacher. uAx Achse (Ort, Richtung), uF Faktor oben, unten, seitlich. uBe Schenkel anlegen */
/* Zahl als GLSL-Literal */
const zahl = x => { const t = String(+(+x).toFixed(5)); return /[.e]/.test(t) ? t : t + "."; }, v3 = a => `vec3(${a.map(zahl).join(",")})`;
/* Die Programme entstehen je Art: Farben, Muster und ein paar Maße stehen als Zahlen im Quelltext */
function programme(art) {
const Q = art.glsl, SK = art.SK, BK = [SK.KNIE[0] - 1.2, SK.KNIE[1] + .6, SK.KNIE[2] * .9], BF = [SK.FERSE[0] - .5, SK.FERSE[1] + .2, SK.FERSE[2]], R = Q.rund, KE = Q.kerbe, HG = Q.hornglanz ?? 1 /* Glanz des Schnabels */, GLZ = Q.glanz || [1, 1, 1] /* Farbe und Stärke des Federglanzes, Rabenvögel bläulich */;
const KNOCHEN = `uniform vec4 uQ[11],uT[11],uAx[9],uF[9];uniform float uBe;vec3 dr(vec4 q,vec3 p){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
vec3 form(vec3 p,int a,int b,float w){if(a>5)return p;float d0=dot(p.xy-uAx[0].xy,uAx[0].zw),fr=0.;int i=d0<0.?0:7;if(d0>=0.){fr=1.;for(int k=1;k<9;k++){float d=dot(p.xy-uAx[k].xy,uAx[k].zw);if(d<0.){i=k-1;fr=d0/(d0-d);break;}d0=d;}}
  vec4 A=mix(uAx[i],uAx[i+1],fr),f=mix(uF[i],uF[i+1],fr);vec2 n=normalize(vec2(-A.w,A.z));float y=dot(p.xy-A.xy,n);vec3 r=vec3(p.xy+n*y*(mix(f.y,f.x,smoothstep(-2.,2.,y))-1.),p.z*f.z);
  if(b>7&&b<10){vec3 K=vec3(${zahl(BK[0])},${zahl(BK[1])},b==8?${zahl(BK[2])}:${zahl(-BK[2])}),F=vec3(${zahl(BF[0])},${zahl(BF[1])},b==8?${zahl(BF[2])}:${zahl(-BF[2])}),e=F-K,c=K+e*clamp(dot(p-K,e)/dot(e,e),0.,1.);return mix(r,c+(p-c)*uBe,w);}
  return a==5?mix(r,p,w):r;}
void gelenk(int a,int b,float w,inout vec3 p,inout vec3 n,inout vec3 d){vec4 Q=uQ[a]*(1.-w)+uQ[b]*w*(dot(uQ[a],uQ[b])<0.?-1.:1.);Q=normalize(Q);p=mix(dr(uQ[a],p)+uT[a].xyz,dr(uQ[b],p)+uT[b].xyz,w);n=dr(Q,n);d=dr(Q,d);}`;
const LICHT = `uniform vec3 uSonne,uSF,uHimmel,uBoden,uAuge;uniform highp sampler2DShadow uSch;uniform float uAlles,uWasser;
float schat(vec3 s,float w){float r=0.,a=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*6.283;mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a));for(int i=0;i<7;i++){float f=float(i),k=sqrt((f+.5)/7.);r+=texture(uSch,vec3(s.xy+m*vec2(cos(f*2.4),sin(f*2.4))*k*w,s.z));}return r/7.;}
vec3 fuell(vec3 N,vec3 V){return vec3(.34,.33,.31)*(.25+.75*max(0.,dot(N,V)));}
vec3 ton(vec3 c){c=max(vec3(0),c*uAlles);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.94);float m=max(c.r,max(c.g,c.b));c*=(1.-exp(-m*1.2))/max(m,1e-4);c=pow(clamp(c,0.,1.),vec3(1./2.2));return mix(c,c*c*(3.-2.*c),.40);}`;
const V_KLEIN = `#version 300 es
precision highp float;layout(location=0)in vec2 a;layout(location=1)in vec4 iP;layout(location=2)in vec4 iN;layout(location=3)in vec4 iD;layout(location=4)in vec4 iC;layout(location=5)in vec4 iR;layout(location=6)in vec4 iM;layout(location=7)in vec4 iB;layout(location=8)in vec4 iX;layout(location=9)in vec4 iS;
${KNOCHEN}${FARBE}uniform mat4 uV,uL;uniform vec3 uAuge,uWind;uniform float uPlust,uAtem,uKehle,uBreit;out vec2 u;out vec3 vN,vG,vD,vP,vS;flat out vec4 vC,vR,vM;flat out vec4 vE;out float vL;
void main(){vec3 p=iP.xyz*${zahl(32767 / (art.fein || 800))},n=normalize(iN.xyz),d=normalize(iD.xyz);float L=iP.w*13.1068,fall=iN.w,se=iD.w,f=a.y;
  vec3 q=cross(n,d);float pl=uPlust*(.55+.45*se),heb=iX.w*.30+.55*pl+uKehle*iX.z*.28,B=L*iX.x*uBreit;
  vec3 r=p+n*(.05+.05*abs(se)+pl*L*.10)+d*L*f*(1.-.10*pl)+n*(L*heb*f*(1.-.55*f)-fall*L*f*f*.85)+q*(a.x*B+se*.05*L*f*f)-n*a.x*a.x*B*.30;r+=n*uAtem*.10*smoothstep(${zahl(Q.atem[0])},${zahl(Q.atem[1])},p.y);
  vec3 t=normalize(d+n*(heb*(1.-1.1*f)-fall*1.7*f)),nn=normalize(n-d*(heb*(1.-1.1*f)-fall*1.7*f)+q*a.x*.45),g=n,t2=t,o=p;int A=int(iB.y*255.+.5),Z=int(iB.z*255.+.5);
  int A2=int(iS.x*255.+.5),Z2=int(iS.y*255.+.5);vec3 r2=form(r,A2,Z2,iS.z),n2=nn,t3=t;/* die Spitze hängt an den Knochen ihrer eigenen Stelle */gelenk(A2,Z2,iS.z,r2,n2,t3);r=form(r,A,Z,iB.w);o=form(o,A,Z,iB.w);gelenk(A,Z,iB.w,r,nn,t);gelenk(A,Z,iB.w,o,g,t2);r=mix(r,r2,f);nn=normalize(mix(nn,n2,f));t=normalize(mix(t,t3,f));r+=uWind*L*f*f*(.6+.4*se);
  u=a;vN=nn;vG=g;vD=t;vP=r;vL=L;vC=vec4(lin(iC.rgb),iC.a);if(Z>7&&Z<10)vC.rgb=mix(vC.rgb,${v3(Q.bauch)},smoothstep(-.02,.12,iB.w)*(1.-uBe)*1.35);/* angelegte Schenkel gehen im Bauch auf */vR=vec4(lin(iR.rgb),iR.a);vM=vec4(lin(iM.rgb),iM.a*10.2);vE=vec4(se*.5+.5,iB.x*10.2,iX.y,iX.x);vec4 s=uL*vec4(r+g*.25,1.);vS=s.xyz*.5+.5;gl_Position=dot(g,normalize(uAuge-o))<-.45?vec4(2,2,2,1):uV*vec4(r,1.);}`;
const F_KLEIN = `#version 300 es
precision highp float;in vec2 u;in vec3 vN,vG,vD,vP,vS;flat in vec4 vC,vR,vM,vE;in float vL;out vec4 o;${FARBE}${LICHT}
void main(){if(vP.y<uWasser)discard;float x=u.x,ax=abs(x),y=u.y,z=vE.x,fr=vE.z;
  /* Umriss: Deckfeder rund, Pelzfeder schmal und ausgefranst */
  float rund=sqrt(max(0.,1.-pow(max(0.,(y-.60)/.40),2.2)))*(.35+.65*smoothstep(0.,.35,y)),tr=step(3.5,vM.w)*step(vM.w,5.5),spitz=(.35+.65*smoothstep(0.,.3,y))*pow(max(0.,1.-pow(y,mix(2.2,1.8,tr))),mix(.75,.95,tr)),pr=mix(rund,spitz,max(fr,tr));
  float ba=(y-ax*mix(.34,.5,fr))*vL*7.+z*31.,k=floor(ba),fz=hs(vec2(k,floor(z*97.)+step(0.,x)*3.)),e=pr*(1.-fr*.34*fz)-ax,w=max(fwidth(ax),.02),sp=step(.93,hs(vec2(k*.5,z*51.)))*smoothstep(.45,.8,ax/max(pr,.05))*fr;
  float al=clamp(e/w+.5,0.,1.)*(1.-sp);if(al<.08)discard;
  float r=ax/max(pr,.05),lod=1.-smoothstep(.35,1.1,fwidth(ba)),st=mix(1.,.86+.28*ra1(ba,z*9.),lod);
  vec3 c=vC.rgb;float t=floor(vM.w+.5),m=0.;
  if(t>.5&&t<1.5||t>4.5){/* Strichfeder: dunkler Tropfen am Schaft */m=smoothstep(.62,.30,ax/max(.1,pr)*vE.y*.62+.25*smoothstep(.75,1.,y));}
  else if(t>1.5&&t<2.5){/* Querbänder, leicht gebogen */float s=(y-.55)*vE.y-ax*ax*.55+(vM.w-t)*1.25+(ra1(x*3.,z*40.)-.5)*.22;m=smoothstep(-.25,.65,sin(s*6.2832))*(.72+.28*hs(vec2(z,4.)));}
  else if(t>2.5&&t<3.5){m=smoothstep(1.,.7,length(vec2(x*1.8,(y-.72)/.16)));}
  c=mix(c,vM.rgb,m);float ra=max(smoothstep(1.-vR.a*2.1,1.-vR.a*.7,r),smoothstep(1.-vR.a*1.2,1.-vR.a*.35,y));/* Brustfeder: heller Strich an den Kanten, eine Seite stärker */if(tr>.5)ra=smoothstep(vR.a*1.5,vR.a*.7,(pr-ax)*(x*(z-.5)>0.?1.:2.2))*smoothstep(.3,.65,y);c=mix(c,vR.rgb,ra*step(.01,vR.a));
  c*=mix(1.,.55,smoothstep(.07,.02,ax)*smoothstep(.95,.3,y)*(1.-fr)*lod);c*=st*mix(.50,1.06,smoothstep(.12,.72,y));
  vec3 V=normalize(uAuge-vP),N=normalize(mix(normalize(vN),normalize(vG),.35+.3*fr));if(dot(N,V)<-.3)N=-N;vec3 T=normalize(vD+cross(vG,vD)*x*.7);float nl=dot(N,uSonne),th=dot(T,uSonne),s=schat(vS,.0045),di=mix(clamp((nl+.25)/1.25,0.,1.),clamp(nl+.3,0.,1.)*sqrt(max(0.,1.-th*th)),.35*fr);
  vec3 li=(uSF*di*s+(mix(uBoden,uHimmel,N.y*.5+.5)*1.45+fuell(N,V)))*mix(.35,1.,vC.a);float ri=pow(1.-abs(dot(normalize(vG),V)),3.);li+=uHimmel*ri*.35*vC.a;vec3 H=normalize(uSonne+V);float tv=dot(T,H),gl=pow(sqrt(max(0.,1.-tv*tv)),36.)*max(0.,nl)*s;
  o=vec4(ton(c*li+uSF*${v3(GLZ)}*gl*.022*(1.-fr*.6)*st),al);}`;
/* Große Federn: gebogenes Band. iA Ansatz und Länge, iD Richtung und halbe Breite, iN Fläche und Biegung, iE Gruppe, Nummer, Art, Zufall, iF seitlicher Schwung, Falt, Finger, Seite */
const V_BAND = `#version 300 es
precision highp float;layout(location=0)in vec2 a;layout(location=1)in vec4 iA;layout(location=2)in vec4 iD;layout(location=3)in vec4 iN;layout(location=4)in vec4 iE;layout(location=5)in vec4 iF;uniform mat4 uV,uL;uniform float uTief;out vec2 u;out vec3 vN,vD,vP,vS;flat out vec4 vE,vF;out float vL;
void main(){float f=a.y,L=iA.w,B=iD.w;vec3 d=iD.xyz,n=iN.xyz,q=cross(n,d);float se=iF.w;
  /* Außenfahne schmal, Innenfahne breit: x>0 ist außen */float br=a.x>0.?mix(1.,.62,step(iE.x,1.5)):1.;float x=a.x*B*br;
  vec3 r=iA.xyz+d*L*f+n*iN.w*L*f*f+q*se*(x+iF.x*L*f*f)-n*(a.x*a.x*B*.16+.0*f);vec3 t=normalize(d+n*2.*iN.w*f+q*se*2.*iF.x*f);vN=normalize(cross(t,q*se)*se*-1.+0.*n);vN=normalize(n-d*2.*iN.w*f+q*se*a.x*.30);vD=t;vP=r;u=a;vE=iE;vF=iF;vL=L;vec4 s=uL*vec4(r,1.);vS=s.xyz*.5+.5;gl_Position=uTief>.5?s:uV*vec4(r,1.);}`;
const F_BAND = `#version 300 es
precision highp float;in vec2 u;in vec3 vN,vD,vP,vS;flat in vec4 vE,vF;in float vL;out vec4 o;uniform float uTief;${FARBE}${LICHT}
float band(float y,float n,float b,float z){float s=y*n+z*.15,w=fwidth(s)+.06,k=abs(fract(s)-.5);return smoothstep(b*.5+w,b*.5-w,k);}
${Q.konst}
void main(){float g=vE.x,x=u.x,ax=abs(x),y=u.y,z=vE.w,i=vE.y,ar=vE.z,falt=vF.y;
  /* Umriss */float rd=g<.5?${zahl(R[0])}:g<1.5?${zahl(R[1])}:g<2.5?${zahl(R[2])}:g<3.5?${zahl(R[3])}:g<4.5?${zahl(R[4])}:${zahl(R[5])},pr=(.30+.70*smoothstep(0.,.16,y))*sqrt(max(0.,1.-pow(max(0.,(y-1.+rd)/rd),2.4)));
  ${Q.spitz ? `if(g>3.5&&g<4.5){float sp=max(0.,(y-${zahl(Q.spitz[0])})/${zahl(1 - Q.spitz[0])});pr*=mix(1.,${zahl(Q.spitz[1])},pow(sp,1.4));}/* steife spitze Stützfedern */` : ""}if(vF.z>.5)pr*=mix(1.,x>0.?${zahl(KE[0])}:${zahl(KE[1])},smoothstep(${zahl(KE[2])},${zahl(KE[3])},y))*mix(1.,${zahl(KE[4])},smoothstep(.8,1.,y));
  float ba=(y*vL-ax*vD.x*0.-ax*.9)*3.2+z*40.,w=max(fwidth(ax),.012),kerb=step(.988,hs(vec2(floor(ba*.35),z*77.)))*smoothstep(.55,.9,ax/max(pr,.05)),al=clamp((pr-ax)/w+.5,0.,1.)*(1.-kerb*.9);if(al<.1)discard;if(uTief>.5){if(al<.5)discard;o=vec4(1);return;}
  if(vP.y<uWasser)discard;vec3 V=normalize(uAuge-vP),N=normalize(vN);bool un=dot(N,V)<0.;if(vF.y<.35)un=vE.x>2.5&&vE.x<3.5;if(vE.x>3.5&&vE.x<4.5)un=dot(N,V)<0.;if(dot(N,V)<0.)N=-N;
  float r=ax/max(pr,.05),lod=1.-smoothstep(.35,1.2,fwidth(ba)),st=mix(1.,.88+.24*ra1(ba,z*9.),lod),en=1.-y,kr=max(r,smoothstep(.72,1.,y)*.98);vec3 c;float glz=1.;
  if(g>7.5){/* Federn am Lauf (befiederte Beine) */c=${v3(Q.lauf || art.bein.befiedert?.farbe || [0, 0, 0])}*mix(.8,1.15,hs(vec2(z,2.)))*mix(.85,1.1,y);${art.bein.befiedert?.farbe ? `if(ax>pr*(1.-smoothstep(.2,1.,y)*(.35+.6*hs(vec2(floor(ba*.7),z*57.)))))discard;c*=mix(.72,1.1,smoothstep(0.,.7,y));/* Schenkelfedern der Spechte, fransig */` : ""}}
  else{${Q.muster}}
  c*=mix(1.,.45,smoothstep(.055,.02,ax)*smoothstep(1.,.5,y)*(g<2.5||g>5.5?.9:.5));if(un)c=mix(c,mix(c,${v3(Q.schaft)},.6),smoothstep(.04,.015,ax)*step(g,1.5)*smoothstep(.65,.45,y));c*=st*mix(.55,1.05,smoothstep(.10,.60,y))*mix(1.,.86,smoothstep(.2,1.,-x)*(un?0.:1.));
  vec3 T=normalize(vD+cross(N,vD)*x*.7);float nl=dot(N,uSonne),s=schat(vS+vec3(0,0,-.0022),.0032),di=clamp((nl+.15)/1.15,0.,1.);
  /* Gegenlicht scheint durch die offene Schwinge */float durch=max(0.,-nl)*.55*falt*step(.5,1.-step(1.5,g)*(1.-step(3.5,g)));vec3 li=uSF*(di*s+durch*mix(.5,1.,s))+mix(uBoden,uHimmel,N.y*.5+.5)*1.4+fuell(N,V);float ri=pow(1.-abs(dot(N,V)),4.);li+=uHimmel*ri*.4;
  vec3 H=normalize(uSonne+V);float tv=dot(T,H),gl=pow(sqrt(max(0.,1.-tv*tv)),48.)*max(0.,nl)*s;o=vec4(ton(c*li+uSF*${v3(GLZ)}*gl*.035*st*glz+uHimmel*ri*.02),al);}`;
/* Haut, Schnabel, Beine, Augen */
const V_HAUT = `#version 300 es
precision highp float;layout(location=0)in vec3 iP;layout(location=1)in vec3 iN;layout(location=2)in vec4 iC;layout(location=3)in vec3 iB;${KNOCHEN}${FARBE}uniform mat4 uV,uL;uniform float uTief,uFest;out vec3 vN,vP,vC,vS,vO;out float vA;
void main(){vec3 p=iP,n=iN,d=iN;vO=p;if(uFest<1.5){int a=int(iB.x+.5),b=int(iB.y+.5);p=form(p,a,b,iB.z);gelenk(a,b,iB.z,p,n,d);}vP=p;vN=n;vC=lin(iC.rgb);vA=iC.a;vec4 s=uL*vec4(p+n*.12,1.);vS=s.xyz*.5+.5;gl_Position=(uTief>.5?uL:uV)*vec4(p,1.);}`;
const F_HAUT = `#version 300 es
precision highp float;in vec3 vN,vP,vC,vS,vO;in float vA;out vec4 o;uniform float uArt,uLid,uGlanz;uniform vec3 uX,uY,uZ,uAM,uIris,uXw,uYw;uniform vec4 uRing;uniform float uRingAb;uniform vec2 uAR;${FARBE}${LICHT}
void main(){if(vP.y<uWasser)discard;vec3 N=normalize(vN),V=normalize(uAuge-vP);if(dot(N,V)<0.)N=-N;float s=schat(vS,.004);vec3 c=vC,H=normalize(uSonne+V);float sp=0.,gl=0.,ao=1.;
  if(uArt<.5){ao=vA*.7;}
  else if(uArt<1.5){/* Horn und Haut */if(vA<.95){float y=vA*22.,r=abs(fract(y)-.5)*2.;c*=mix(.58,1.06,smoothstep(.0,.34,r))*(.86+.24*ra1(y*1.7+vN.x*2.5,vN.z*0.+3.));N=normalize(N+vec3(0,1,0)*(fract(y)-.5)*.5);sp=pow(max(0.,dot(N,H)),22.)*.12;}else{float dk=(1.-smoothstep(.03,.25,dot(c,vec3(.33))))*step(c.r,c.b*1.6);sp=pow(max(0.,dot(N,H)),mix(24.,60.,dk))*mix(.16,.38,dk)*${zahl(HG)};}gl=.10;}
  else{/* Auge */vec3 e=vO-uAM,l=vec3(dot(e,uX),dot(e,uY),dot(e,uZ))/.92;float ir=length(l.xy),pu=uAR.y*.78,wi=atan(l.y,l.x);vec3 i=uIris*mix(.75,1.35,ra1(wi*14.,3.))*mix(1.35,.45,smoothstep(.50,.84,ir))*mix(.75,1.25,smoothstep(.5,-.6,l.y));c=mix(vec3(.004),i,smoothstep(pu-.02,pu+.02,ir));c*=mix(.35,1.,smoothstep(.84,.72,ir));/* farbiger Lederhautring um die Iris (Bartgeier) */c=mix(c,uRing.rgb,uRing.a*smoothstep(uRingAb-.02,uRingAb+.02,ir));
    vec3 R=reflect(-V,N);float fr=.05+.7*pow(1.-max(0.,dot(N,V)),5.);vec3 um=mix(uBoden*.4,uHimmel*1.6,smoothstep(-.3,.5,R.y));vec3 li=uSF*(max(0.,dot(N,uSonne))*.8*s+.15)+uHimmel*.8;
    /* Lichtpunkte: in der Ebene des Auges festgelegt und nur ein wenig mit dem Blick wandernd, so liegen sie aus jeder Richtung auf der Iris statt unter dem Lid */
    float vorn=sign(uX.x),iris=smoothstep(pu-.02,pu+.02,ir);vec2 g=vec2(vorn*.20,.22)+vec2(dot(V,uXw),dot(V,uYw))*.30;g*=min(1.,.42/max(length(g),1e-4));
    /* durchscheinendes Licht: die Iris leuchtet dem Lichtpunkt gegenüber warm auf, dazu ein feiner heller Saum */vec2 d2=l.xy+g*1.25;c+=uIris*iris*smoothstep(.84,.70,ir)*exp(-dot(d2,d2)*5.)*.85*uGlanz;
    vec3 k=c*li+um*fr*.7;/* weiches Spiegelbild des Himmels oben */vec2 d3=(l.xy-vec2(g.x*.3,.32))*vec2(1.,2.);k+=mix(uHimmel,vec3(.45,.58,.80),.6)*exp(-dot(d3,d3)*6.)*smoothstep(.80,.66,ir)*.17*uGlanz;
    /* nasse Kante am unteren Lid */k+=uHimmel*.16*uGlanz*smoothstep(.66,.74,ir)*smoothstep(.82,.76,ir)*smoothstep(-.15,-.6,l.y);
    /* Schatten des Oberlids, Lid schließt von unten und oben */k*=mix(.30,1.,smoothstep(.56,.10,l.y+.12*l.x*sign(uX.x)));float zu=max(smoothstep(-.02,.02,l.y-mix(.58-.12*l.x*sign(uX.x),.12,uLid)),smoothstep(-.02,.02,mix(-1.,.15,uLid)-l.y));/* Glanzlicht: mindestens gut einen Bildpunkt groß */float pw=fwidth(l.x),gr=max(.15*uGlanz,1.2*pw),lp=1.-smoothstep(gr-pw-.02,gr+pw*.5+.02,length((l.xy-g)*vec2(1.,1.12))),l2=1.-smoothstep(.02,.09,length(l.xy+g*.8));k=mix(k,vec3(1.7,1.72,1.75),lp*(1.-smoothstep(.5,.85,uLid)));k+=vec3(.20,.19,.18)*l2*uGlanz;/* Lid mit feinem Flaum, im Ton der Federn ringsum */float fl=ra1(atan(l.y,l.x)*26.,floor(ir*7.))*.6+.4*ra1(atan(l.y,l.x)*61.,floor(ir*11.));vec3 lc=mix(${v3(Q.lid[0])},${v3(Q.lid[1])},fl)*(li*.8+.2)*mix(.10,1.,smoothstep(0.,.15,uLid));/* außerhalb der Iris liegt Lidhaut, kein schwarzer Ball */k=mix(k,lc,max(zu,0.));k=mix(k,lc,smoothstep(.80,.88,ir));o=vec4(ton(k),1.);return;}
  float nl=clamp((dot(N,uSonne)+.10)/1.10,0.,1.);vec3 li=(uSF*nl*s+mix(uBoden,uHimmel,N.y*.5+.5)*1.1+fuell(N,V))*ao;float fr=pow(1.-max(0.,dot(N,V)),4.);o=vec4(ton(c*li+uSF*sp*s*2.+uHimmel*fr*gl),1.);}`;
return { klein: [V_KLEIN, F_KLEIN], band: [V_BAND, F_BAND], haut: [V_HAUT, F_HAUT] };
}
const starte = (gl, a, b) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, a], [gl.FRAGMENT_SHADER, b]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); p["s" + t] = h; } gl.linkProgram(p); return p; };
/* Merker je Zeichenfläche: nach Quelltext, so teilen sich gleiche Arten die Programme. Vor der ersten Art gibt es nichts zu übersetzen */
const vorab = () => new Map();

function bild(gl, bin, _, wahl = {}) {
  const dv = new DataView(bin), by = new Uint8Array(bin), nJ = dv.getUint32(0, true), art = JSON.parse(new TextDecoder().decode(by.subarray(4, 4 + nJ))), { nF, nV, nD, nP, nI, FB, SK } = art, boden = wahl.boden || (() => 0), merker = wahl.progs || new Map(), progs = {};
  for (const [n, x] of Object.entries(programme(art))) { const k = x.join("\n"); let e = merker.get(k); if (!e) { const p = starte(gl, ...x); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(n + ": " + gl.getProgramInfoLog(p) + gl.getShaderInfoLog(p["s" + gl.VERTEX_SHADER]) + gl.getShaderInfoLog(p["s" + gl.FRAGMENT_SHADER])); const u = {}; for (let i = 0, z = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < z; i++) { const x = gl.getActiveUniform(p, i).name; u[x.replace("[0]", "")] = gl.getUniformLocation(p, x); } merker.set(k, e = { p, u }); } progs[n] = e; }
  const { FEDERN, SCHULTER, BUERZEL, ACHSE0, AD, AN } = art.fl, P = { ...FP, ...art.fl.p }, { huelle, quer } = huellen(art.fl), ST = art.sw.federn, BEIN = art.bein, LF = BEIN.befiedert, NL = LF ? 2 * LF.reihen * LF.rund : 0, NFL = FEDERN.length, NS = SCHULTER.length, NF = NFL * 2 + NS * 2 + ST.length + BUERZEL.length + NL;
  const buf = (d, z = gl.ARRAY_BUFFER, w = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(z, b); gl.bufferData(z, d, w); return b; }, at = (i, n, t, norm, st, o, div = 0) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, t, norm, st, o); gl.vertexAttribDivisor(i, div); };
  const gitter = (n, m) => { const P = [], D = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) P.push(i / n * 2 - 1, j / m); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; D.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1); } return { P: new Float32Array(P), D: new Uint16Array(D) }; };
  let o = 4 + nJ; const g1 = gitter(2, 4), vK = gl.createVertexArray(); gl.bindVertexArray(vK); buf(g1.P); at(0, 2, gl.FLOAT, false, 0, 0); buf(g1.D, gl.ELEMENT_ARRAY_BUFFER); buf(by.subarray(o, o + nF * FB)); at(1, 4, gl.SHORT, true, FB, 0, 1); at(2, 4, gl.BYTE, true, FB, 8, 1); at(3, 4, gl.BYTE, true, FB, 12, 1); for (let i = 0; i < 6; i++) at(4 + i, 4, gl.UNSIGNED_BYTE, true, FB, 16 + i * 4, 1); o += nF * FB;
  /* feste Netze: Ort 3, Normale 3, Farbe 4, Knochen a, b, Anteil */
  const netzVon = (n, lies, D) => { const f = new Float32Array(n * 13); for (let i = 0; i < n; i++) f.set(lies(i), i * 13); const vao = gl.createVertexArray(); gl.bindVertexArray(vao); buf(f); at(0, 3, gl.FLOAT, false, 52, 0); at(1, 3, gl.FLOAT, false, 52, 12); at(2, 4, gl.FLOAT, false, 52, 24); at(3, 3, gl.FLOAT, false, 52, 40); buf(D, gl.ELEMENT_ARRAY_BUFFER); return { vao, n: D.length }; };
  const oV = o, HAUT = netzVon(nV, i => { const k = oV + i * 16; return [0, 2, 4].map(x => dv.getInt16(k + x, true) / (art.fein || 800)).concat([8, 9, 10].map(x => dv.getInt8(k + x) / 127), [12, 13, 14, 15].map(x => by[k + x] / 255), [by[k + 6], by[k + 11], by[k + 7] / 255]); }, new Uint16Array(bin.slice(oV + nV * 16, oV + nV * 16 + nD * 2))); o += nV * 16 + Math.ceil(nD / 2) * 4;
  const oP = o, FEST = netzVon(nP, i => { const k = j => dv.getFloat32(oP + i * 40 + j * 4, true); return [0, 1, 2, 3, 4, 5, 6, 7, 8].map(k).concat(1, floor(k(9) + 1e-3), min(7, floor(k(9) + 1e-3) + 1), k(9) >= 7 ? 0 : max(0, k(9) - floor(k(9) + 1e-3))); }, new Uint16Array(bin.slice(oP + nP * 40, oP + nP * 40 + nI * 2)));
  const AUGEN = [1, -1].map(s => { const A = art.auge, m = [A.m[0], A.m[1], s * A.m[2]], z = v.e([A.n[0], A.n[1], s * A.n[2]]), x = v.e(v.x(A.hoch || [0, 1, 0], z)), y = v.x(z, x), n = 24, P = [], D = []; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const a = PI * j / n, b = 2 * PI * i / n; P.push([sin(a) * cos(b), cos(a), sin(a) * sin(b)]); } for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; D.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1); } return { m, x, y, z, o: netzVon(P.length, i => [...v.p(m, P[i], A.r), ...P[i], 0, 0, 0, 1, 6, 6, 0], new Uint16Array(D)) }; });
  /* Beine: Schläuche, je Bild neu */
  const RING = 10, BV = new Float32Array(13 * 3600), BD = []; let nB = 0, fertig = false; const vB = gl.createVertexArray(); gl.bindVertexArray(vB); const bB = buf(BV.byteLength, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); at(0, 3, gl.FLOAT, false, 52, 0); at(1, 3, gl.FLOAT, false, 52, 12); at(2, 4, gl.FLOAT, false, 52, 24); at(3, 3, gl.FLOAT, false, 52, 40); const bBD = buf(new Uint16Array(32000), gl.ELEMENT_ARRAY_BUFFER, gl.DYNAMIC_DRAW);
  const g2 = gitter(4, 9), vS = gl.createVertexArray(); gl.bindVertexArray(vS); buf(g2.P); at(0, 2, gl.FLOAT, false, 0, 0); buf(g2.D, gl.ELEMENT_ARRAY_BUFFER); const FA = new Float32Array(NF * FW), bS = buf(FA.byteLength, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); for (let i = 0; i < 5; i++) at(1 + i, 4, gl.FLOAT, false, FW * 4, i * 16, 1); gl.bindVertexArray(null);
  const SG = wahl.schatten || 1536, tS = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tS); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, SG, SG, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null); for (const [k, w] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, w);
  const alt = gl.getParameter(gl.FRAMEBUFFER_BINDING), fS = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fS); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tS, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, alt);

  /* ---------- Gelenke ---------- */
  const A0 = [...SK.HALS_A, 0], H0 = [...SK.HALS_H, 0], TA = [...SK.HALS_TA, 0], TH = [...SK.HALS_TH, 0], HU = [...SK.HUEFTE, 0], T0 = v.l(v.p(SK.FERSE, SK.KNIE, -1)), LAUF = v.l(v.p(SK.FUSS, SK.FERSE, -1));
  const GRIFF = SK.HALS_GRIFF || 1 / 3; let halsG = GRIFF, halsT = TA; /* halsG: Griffweite des Bogens im Verhältnis zur Sehne, halsT: Richtung am Rumpf */
  const bogen = (H, tH, t) => { const l = v.l(v.p(H, A0, -1)) * halsG, a = 1 - t, P1 = v.p(A0, halsT, l), P2 = v.p(H, tH, -l), p = [0, 1, 2].map(i => a * a * a * A0[i] + 3 * a * a * t * P1[i] + 3 * a * t * t * P2[i] + t * t * t * H[i]), d = [0, 1, 2].map(i => a * a * (P1[i] - A0[i]) + 2 * a * t * (P2[i] - P1[i]) + t * t * (H[i] - P2[i])); return [p, v.e(d)]; };
  const HR = [1, 2, 3, 4, 5].map(i => bogen(H0, TH, i / 6));
  /* Lange Hälse (SK.HALS_LANG): Die Länge bleibt gleich, also krümmt sich der Hals stärker, wenn der Kopf näher kommt */
  const halsLang = (H, tH) => { let l = 0, p = A0; for (let i = 1; i <= 12; i++) { const q = bogen(H, tH, i / 12)[0]; l += v.l(v.p(q, p, -1)); p = q; } return l; }, HL0 = halsLang(H0, TH), HS0 = v.e(v.p(H0, A0, -1));
  const halsStellen = (H, lokal) => { const w = q.von(HS0, v.e(v.p(H, A0, -1))), tH = v.e(v.mi(q.dreh(lokal, TH), q.dreh(w, TH), .3)); halsT = v.e(v.mi(halsT, q.dreh(w, halsT), .5)); let a = .12, b = 4; for (let i = 0; i < 14; i++) { halsG = (a + b) / 2; if (halsLang(H, tH) > HL0) b = halsG; else a = halsG; } return tH; };
  /* Rumpfform je Bild. Im Flug nach Seitenaufnahmen: Rumpf nur ein Fünftel so hoch wie der Vogel lang ist. Beim Beugen gibt die Kehlseite des Halses nach */
  const AX = SK.ACHSE.map((a, i, S) => { const p = S[max(0, i - 1)], n = S[min(S.length - 1, i + 1)], l = hypot(n[0] - p[0], n[1] - p[1]); return [a[0], a[1], (n[0] - p[0]) / l, (n[1] - p[1]) / l]; }), AXF = new Float32Array(AX.flat()), FF = new Float32Array(36).fill(1);
  const { schmal: SCHMAL, beuge: BEUGE, knieFlug: KF, laufFlug } = art.form;
  const formen = h => { const k = klemm(h.schlank || 0), b = auf(.45, 1.5, -h.kn) * klemm(cos(h.kd) + .35); for (let i = 0; i < 9; i++) { const S = SCHMAL[i]; FF[i * 4] = mi(1, S[0], k); FF[i * 4 + 1] = mi(1, S[1], k) * (1 - b * BEUGE[i]); FF[i * 4 + 2] = mi(1, S[2], k) * (1 - .3 * b * BEUGE[i]); } return k; };
  const form = p => { let d0 = (p[0] - AX[0][0]) * AX[0][2] + (p[1] - AX[0][1]) * AX[0][3], i = 0, f = 0; if (d0 >= 0) { i = 7; f = 1; for (let k = 1; k < 9; k++) { const d = (p[0] - AX[k][0]) * AX[k][2] + (p[1] - AX[k][1]) * AX[k][3]; if (d < 0) { i = k - 1; f = d0 / (d0 - d); break; } d0 = d; } } const A = AX[i].map((x, j) => mi(x, AX[i + 1][j], f)), l = hypot(A[2], A[3]), n = [-A[3] / l, A[2] / l], y = (p[0] - A[0]) * n[0] + (p[1] - A[1]) * n[1], g = j => mi(FF[i * 4 + j], FF[i * 4 + 4 + j], f), s = y * (mi(g(1), g(0), auf(-2, 2, y)) - 1); return [p[0] + n[0] * s, p[1] + n[1] * s, p[2] * g(2)]; };
  function gelenke(h) {
    formen(h);
    const E = {}, rd = q.a(0, 1, 0, h.dreh), rk = q.mal(q.mal(rd, q.a(0, 0, 1, h.nick)), q.a(1, 0, 0, h.roll)), hv = q.dreh(rd, [HU[0], 0, 0]), ort = [h.x + hv[0], (h.bodenlos ? 0 : boden(h.x, h.z)) + h.y + HU[1] - h.duck, h.z + hv[2]], K = { r: rk, t: v.p(ort, q.dreh(rk, HU), -1) }; E.K = K; E.rd = rd;
    /* Kopf zur Standrichtung ausgerichtet: bleibt ruhig, wenn sich der Rumpf neigt */
    const lokal = q.mal(q.inv(q.mal(q.a(0, 0, 1, h.nick), q.a(1, 0, 0, h.roll))), q.mal(q.mal(q.a(0, 1, 0, h.kd), q.a(0, 0, 1, h.kn)), q.a(1, 0, 0, h.kr)));
    if (h.kw) { const w = q.mal(q.mal(q.inv(q.mal(q.a(0, 0, 1, h.nick), q.a(1, 0, 0, h.roll))), q.a(1, 0, 0, h.kw)), q.mal(q.mal(q.a(0, 1, 0, h.kd), q.a(0, 0, 1, h.kn)), q.a(1, 0, 0, h.kr))); for (let i = 0; i < 4; i++) lokal[i] = w[i]; }
    const H = v.p(H0, [h.hv, h.hh, h.hs]), kopf = { r: lokal, t: v.p(H, q.dreh(lokal, H0), -1) }; let tH = q.dreh(lokal, TH); /* gestreckter Hals (form.halsFlug, form.kopfFlug): im Flug und beim Gründeln läuft er vorn aus der Brust heraus */ const HF = art.form.halsFlug, ge = HF ? klemm(max(h.schlank || 0, h.hals || 0)) : 0; halsT = ge > 0 ? v.e(v.mi(TA, [...HF, 0], ge)) : TA; if (SK.HALS_LANG) tH = halsStellen(H, lokal); else tH = v.e(v.mi(tH, v.e(v.p(H, A0, -1)), .45)); if (ge > 0) tH = v.e(v.mi(tH, q.dreh(lokal, [...(art.form.kopfFlug || HF), 0]), ge));
    const B = [{ r: [0, 0, 0, 1], t: [0, 0, 0] }]; for (let i = 1; i <= 5; i++) { const t = i / 6, [p0, d0] = HR[i - 1], [p, d] = bogen(H, tH, t), dw = q.a(d[0], d[1], d[2], (SK.LIEGT ? h.kw || 0 : h.kd) * auf(.02, 1.05, t)), r = q.mal(dw, q.von(d0, d)); B.push({ r, t: v.p(p, q.dreh(r, p0), -1) }); } B.push(kopf);
    const KI = [...SK.KIEFER, 0], uk = q.mal(lokal, q.a(0, 0, 1, -h.schnabel)); B.push({ r: uk, t: v.p(L.pkt(kopf, KI), q.dreh(uk, KI), -1) });
    /* Beine: Fuß steht, Knie sitzt im Rumpf, die Ferse ergibt sich aus zwei Längen */
    E.bein = []; const inv = q.inv(rk); for (const s of [1, -1]) { const F = h.fuss ? h.fuss[s > 0 ? 0 : 1] : (() => { const o = q.dreh(rd, [SK.FUSS[0] - .5 * s, 0, SK.FUSS[2] * s]); return [h.x + o[0], boden(h.x + o[0], h.z + o[2]), h.z + o[2], h.dreh, 0, 0]; })(), kl = [SK.KNIE[0] - KF[0] * h.flug, SK.KNIE[1] + KF[1] * h.flug, SK.KNIE[2] * s * (1 - KF[2] * h.flug)], knie = L.pkt(K, kl), fuss = [F[0], F[1] + SK.FUSS[1], F[2]], ab = v.p(fuss, knie, -1); let l = v.l(ab), a = T0 * (1 - laufFlug * h.flug), b = LAUF; const r = v.m(ab, 1 / (l || 1)); if (l > (a + b) * .995) { const k = l / ((a + b) * .995); a *= k; b *= k; } if (l < abs(a - b) * 1.02 + .05) l = abs(a - b) * 1.02 + .05;
      const c = klemm((a * a + l * l - b * b) / (2 * a * l), -1, 1), ho = a * sqrt(max(0, 1 - c * c)); let hin = q.dreh(rk, [mi(-1, -.7, h.flug), mi(.1, -.75, h.flug), 0]); /* im Flug knickt die Ferse zum Schwanz hin, nie durch den Rücken */ hin = v.e(v.p(hin, r, -v.k(hin, r))); const ferse = v.p(v.p(knie, r, a * c), hin, ho), D0 = v.e(v.p([SK.FERSE[0], SK.FERSE[1], SK.FERSE[2] * s], [SK.KNIE[0], SK.KNIE[1], SK.KNIE[2] * s], -1)), D1 = v.e(q.dreh(inv, v.p(ferse, knie, -1))), br = q.von(D0, D1); B.push({ r: br, t: v.p(kl, q.dreh(br, [SK.KNIE[0], SK.KNIE[1], SK.KNIE[2] * s]), -1) }); E.bein.push({ ferse, fuss, F, knie }); }
    const SCH = [...SK.SCHWANZ, 0], qs = q.mal(q.a(0, 1, 0, h.schwanzs), q.a(0, 0, 1, -h.schwanz)); E.schwanz = { r: qs, t: v.p(SCH, q.dreh(qs, SCH), -1) }; B.push(E.schwanz); E.lokal = B; E.B = B.map(b => L.mal(K, b)); E.kopf = E.B[6]; return E;
  }
  /* ---------- große Federn ---------- */
  function schwingen(h, E) {
    let j = 0; const K = E.K, setz = (R, Le, D, B, N, bi, g, i, ar, z, sw, falt, fin, s) => { const r = L.pkt(K, R), d = q.dreh(K.r, D), n = q.dreh(K.r, N), o = j++ * FW; FA[o] = r[0]; FA[o + 1] = r[1]; FA[o + 2] = r[2]; FA[o + 3] = Le; FA[o + 4] = d[0]; FA[o + 5] = d[1]; FA[o + 6] = d[2]; FA[o + 7] = B; FA[o + 8] = n[0]; FA[o + 9] = n[1]; FA[o + 10] = n[2]; FA[o + 11] = bi; FA[o + 12] = g; FA[o + 13] = i; FA[o + 14] = ar; FA[o + 15] = z; FA[o + 16] = sw; FA[o + 17] = falt; FA[o + 18] = fin; FA[o + 19] = s; };
    const orth = (n, d) => v.e(v.p(n, d, -v.k(n, d)));
    /* gefaltete Lage aus der Hülle: Ansatz, Mitte und Spitze liegen auf ihr */
    const bogenlage = (R, m0, T, N0, kipp) => { const S = v.p(T, R, -1), Le = v.l(S), m = v.p(m0, v.m(v.p(R, T), .5), -1), /* Parabel durch drei Punkte */ D = v.p(S, m, 4), dl = v.e(D), n = orth(N0, dl), N = v.e(v.p(n, v.x(n, dl), kipp)); return { R, L: v.k(S, dl), D: dl, N, bi: -4 * v.k(m, N) / Le }; };
    /* Ansatz tiefer, Spitze höher, zur Seite leicht gekippt: so deckt jede Feder die nächste, ohne dass sich Schichten türmen */
    const gefaltet = (a, b, hh, ha, kipp = .07, c) => { if (c && c.ha === ha) return c.g; /* hängend: unten über den Schenkel hinweg */ const huelle2 = (u, w, h) => { const p = huelle(u, w, h); p[2] += ha * 2.4 * auf(1, -4.5, w) * auf(-1, 5, u) * auf(23, 14, u); return p; }; const um = (a[0] + b[0]) / 2, wm = (a[1] + b[1]) / 2 - ha * 1.8, m0 = huelle2(um, wm, hh), qu = v.p(huelle(um, wm + .4, hh), huelle(um, wm - .4, hh), -1), R = huelle2(a[0], a[1] - ha * 1.2, hh - .38 - .6 * auf(2, -2, a[0])), T = huelle2(b[0] - ha * .8, b[1] - ha * 2.4, hh + .25), g = bogenlage(R, m0, T, v.x(v.p(T, R, -1), qu), kipp); if (c) { c.ha = ha; c.g = g; } return g; };
    for (const s of [1, -1]) {
      const t = klemm(s > 0 ? h.fr : h.fl, 0, 1.05), arm = s > 0 ? h.ar : h.al, hand = s > 0 ? h.hr : h.hl, vw = s > 0 ? h.vr : h.vl, pf = s > 0 ? h.pr : h.pl, ha = (h.haengt ? h.haengt[s > 0 ? 0 : 1] : 0) * (1 - t), zz = p => [p[0], p[1], p[2] * s];
      /* offene Fläche: Schulter am Rumpf, Arm und Hand mit eigener Neigung, dazwischen weich */
      const SU = P.schulter, [WX, WY] = P.hand, S0 = form([ACHSE0[0] + AD[0] * SU[0] + AN[0] * SU[1], ACHSE0[1] + AD[1] * SU[0] + AN[1] * SU[1], SU[2]]), hin = [AD[0], AD[1], 0], ob = [AN[0], AN[1], 0], NY = P.NY, LY = [[0, 0]]; const wink = Y => mi(arm, hand, auf(P.wink[0], P.wink[1], Y)); for (let i = 1; i <= NY; i++) { const w = wink(i - .5), p = LY[i - 1]; LY.push([p[0] + cos(w), p[1] + sin(w)]); }
      /* halb offen: Arm eingezogen, Hand am Handgelenk nach hinten geklappt. fe 1 ganz eingezogen, 0 gestreckt */
      const fe = 1 - auf(.25, 1, t), pw = pf + fe * .95, zu = 1 - .40 * klemm(pw / .95), e0 = auf(0, .55, t);
      const eben = (X0, Y0, hh) => { const ya = min(Y0, WY), st = klemm(ya / WY), hw = pw * auf(P.knick[0], P.knick[1], Y0), c = cos(hw), s1 = sin(hw), dX = X0 - WX, dY = max(0, Y0 - WY), X = (dY > 0 ? WX + dX * c + dY * s1 : X0) + fe * (P.faltX[0] * sin(PI * st) - P.faltX[1] * st), Y = ya * mi(1, .62, fe) + (dY > 0 ? dY * c - dX * s1 * auf(0, 2, dY) : 0), y = klemm(Y, 0, NY - .001), i = floor(y), f = y - i, a = v.mi([...LY[i], 0], [...LY[i + 1], 0], f), w = wink(Y), n0 = v.p(v.m([0, 0, 1], -sin(w)), ob, cos(w)), tw = vw * (.4 + .6 * auf(0, P.twist, Y)), x = v.p(v.m(hin, cos(tw)), n0, -sin(tw)), n = v.p(v.m(n0, cos(tw)), hin, sin(tw)), aus = v.p(v.m([0, 0, 1], cos(w)), ob, sin(w)), /* vorn gewölbt */ wo = .085 * X0 - .006 * X0 * X0; return { p: v.p(v.p(v.p(v.p(S0, [0, 0, 1], a[0]), ob, a[1]), x, X), n, hh - wo + .3), x, n, aus }; };
      const wende = f => { const hd = f.g === 0 || f.o.p[1] > P.hd; return hd && f.g !== 1 ? (78 - (78 - f.o.w) * zu) * G - pw : f.o.w * G - pw * .45 * auf(P.wende[0], P.wende[1], f.o.p[1]); };
      for (let k = 0; k < NFL; k++) { const f = FEDERN[k], z = (k * .6180339) % 1; if (f.unter && t < .12) { j++; FA.fill(0, (j - 1) * FW, j * FW); continue; }
        const a = t < .55 ? gefaltet(f.z.a, f.z.b, f.z.h, ha, f.g === 0 ? .04 : .07, s > 0 ? f.cr || (f.cr = {}) : f.cl || (f.cl = {})) : null; let R, D, N, Le, bi; if (t > .001) { const o = eben(f.o.p[0], f.o.p[1], f.o.h), w = wende(f); let d = v.p(v.m(o.x, cos(w)), o.aus, sin(w)); d = v.e(v.p(d, o.n, -.05)); const n = orth(o.n, d), b2 = (f.g === 0 ? h.last * mi(.35, 1, f.f) : f.g === 1 ? h.last * .25 : 0) - (f.g === 1 ? .035 : 0) + (f.unter ? .02 : 0); if (a) { const e = e0; R = v.p(v.mi(a.R, o.p, e), [0, 0, 1], sin(PI * e) * 1.5); D = v.e(v.mi(a.D, d, e)); N = orth(v.mi(a.N, n, e), D); Le = mi(a.L, f.o.L, e); bi = mi(a.bi, b2, e); } else { R = o.p; D = d; N = n; Le = f.o.L; bi = b2; } } else { R = a.R; D = a.D; N = a.N; Le = a.L; bi = a.bi; }
        setz(zz(R), Le, zz(D), f.B * (f.unter ? auf(.12, .5, t) : f.weit ? mi(1, f.weit, auf(0, .7, t)) : 1), zz(N), bi, f.g, f.i, f.art || 0, z, f.g === 0 ? .03 : f.g === 1 ? -.02 : 0, t, f.finger ? t : 0, s); }
      for (const S of SCHULTER) { const e = auf(0, 1, t), a = gefaltet(S.a, S.b, S.h * (1 - .45 * e), 0, .06); setz(zz(h.schlank ? art.form.schulterfest ? v.mi(a.R, form(a.R), e) : form(a.R) : a.R), a.L, zz(a.D), S.B, zz(a.N), a.bi, 2, S.i, 5, ((S.r * 7 + S.i) * .37 + .1) % 1, 0, 0, 0, s); }
    }
    /* Schwanz: die Art gibt je Feder Lage zu und gefächert an (art.sw) */
    const X = art.sw.richtung, ob = art.sw.oben, sr = E.schwanz, fa = h.faecher; for (const f of ST) { const w = mi(f.w[0], f.w[1], fa) * G, d = v.p(v.m(X, cos(w)), [0, 0, 1], sin(w)), n = orth(v.p(ob, [0, 0, 1], mi(f.dach[0], f.dach[1], fa)), d), R = v.p([SK.SCHWANZ[0], SK.SCHWANZ[1], f.z], ob, mi(f.hoch[0], f.hoch[1], fa)); setz(L.pkt(sr, R), f.L, q.dreh(sr.r, d), f.B, q.dreh(sr.r, n), f.bi, 4, f.k, 0, f.zz, f.sw, 1, 0, f.s); }
    for (const S of BUERZEL) { const P = S.P.map((p, i) => { const q = h.schlank ? form(p) : p; return v.mi(q, L.pkt(sr, q), S.w[i]); }), g = bogenlage(P[0], P[1], P[2], [AN[0] * cos(S.a), AN[1] * cos(S.a), sin(S.a)], 0); setz(g.R, g.L, g.D, S.B, g.N, g.bi, 2, S.i, S.ar ?? art.fl.buerzelAr ?? 4, (S.r * .31 + S.i * .43) % 1, 0, 0, 0, S.a > 0 ? 1 : -1); }
    if (LF) laufFedern(E, j);
  }
  /* befiederte Läufe (Adler, Bartgeier): kurze Federn rund um den Lauf, von der Ferse nach unten bis zum Anteil LF.bis. Stehen schon in Weltmaßen.
     Wahlweise je Reihe oder für alle: LF.lang (Längenfaktor), LF.hebt (stärker vom Lauf abstehend), dazu LF.streu (zufällige Längenstreuung, Anteil) */
  function laufFedern(E, j) {
    for (const [nr, { ferse, fuss }] of E.bein.entries()) { const ab = v.p(fuss, ferse, -1), ri = v.e(ab), A = v.e(v.x(ri, abs(ri[1]) > .85 ? [1, 0, 0] : [0, 1, 0])), Bn = v.x(ri, A);
      for (let r = 0; r < LF.reihen; r++) for (let i = 0; i < LF.rund; i++) { const t = r / LF.reihen * LF.bis, w = 2 * PI * (i + (r % 2) * .5) / LF.rund, aus = v.p(v.m(A, cos(w)), Bn, sin(w)), zuf = ((r * 29 + i * 7 + nr * 3) * .7548) % 1, je = (x, sonst) => Array.isArray(x) ? x[r] ?? sonst : x ?? sonst, lang = je(LF.lang, 1) * (1 + (LF.streu || 0) * (2 * zuf - 1)), d = v.e(v.p(ri, aus, .22 + je(LF.hebt, 0))), n = v.e(v.p(aus, d, -v.k(aus, d))), R = v.p(v.p(ferse, ab, t), aus, LF.dick * (1 - .4 * t)); FA.set([...R, LF.L * (1 - .25 * t) * lang, ...d, LF.B, ...n, -.04, 8, i, 0, ((r * 13 + i + nr * 5) * .618) % 1, 0, 0, 0, i % 2 ? 1 : -1], j++ * FW); } }
  }
  /* ---------- Beine ---------- */
  const GELB = BEIN.farbe, KRALLE = BEIN.kralle;
  function beine(E) {
    let n = 0; const schlauch = (P, R, C, sch) => { const a = n; let ob = null; for (let i = 0; i < P.length; i++) { const t = v.e(v.p(P[min(P.length - 1, i + 1)], P[max(0, i - 1)], -1)); let A = v.e(v.x(t, abs(t[1]) > .85 ? [1, 0, 0] : [0, 1, 0])); if (ob) { A = v.e(v.p(ob, t, -v.k(ob, t))); } ob = A; const Bn = v.x(t, A); for (let k = 0; k < RING; k++) { const w = 2 * PI * k / RING, d = v.p(v.m(A, cos(w)), Bn, sin(w)); BV.set([...v.p(P[i], d, R[i]), ...d, C[0] / 255, C[1] / 255, C[2] / 255, sch ? .02 + .92 * sch * i / (P.length - 1) : 1, 0, 0, 0], n * 13); n++; } } if (!fertig) for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < RING; k++) { const x = a + i * RING + k, y = a + i * RING + (k + 1) % RING; BD.push(x, y, x + RING, y, y + RING, x + RING); } };
    /* Schwimmhaut zwischen zwei Zehen, BEIN.schwimmhaut: Anteil der Zehenlänge, vorn etwas eingebuchtet */
    const haut = (S, T, no) => { const a = n, Z = 6, C = BEIN.hautfarbe || GELB, Q = BEIN.schwimmhaut; for (let i = 0; i < S.length; i++) for (let k = 0; k <= Z; k++) { const u = k / Z, t = i / (S.length - 1) * Q * (1 - .22 * sin(PI * u)) * (S.length - 1), j = min(S.length - 2, floor(t)), f = t - j, x = v.mi(v.mi(S[j], S[j + 1], f), v.mi(T[j], T[j + 1], f), u); BV.set([x[0], x[1] - .04 * sin(PI * u), x[2], ...no, C[0] / 255, C[1] / 255, C[2] / 255, 1, 0, 0, 0], n * 13); n++; } if (!fertig) for (let i = 0; i < S.length - 1; i++) for (let k = 0; k < Z; k++) { const x = a + i * (Z + 1) + k; BD.push(x, x + 1, x + Z + 1, x + 1, x + Z + 2, x + Z + 1); } };
    for (const [nr, { ferse: a, fuss: b, F, knie }] of E.bein.entries()) { const P = [], R = [], oben = v.p(a, v.p(knie, a, -1), BEIN.schiene ?? .22), mitten = []; P.push(oben); R.push(BEIN.knie); for (let i = 0; i <= 14; i++) { const t = i / 14; P.push(v.mi(a, b, t)); R.push(BEIN.lauf[0] + BEIN.lauf[1] * Math.exp(-t * t * 60) + BEIN.lauf[2] * Math.exp(-(1 - t) * (1 - t) * 60)); } schlauch(P, R, GELB, 1);
      const griff = F[4] || 0, vor = F[5] || 0, fd = q.a(0, 1, 0, F[3]), nk = q.a(0, 0, 1, -vor), fuss = (p, L0, w, hint, i) => { const m = 11, T = [], Q = [], ri = q.dreh(q.mal(q.mal(fd, nk), q.a(0, 1, 0, w)), [1, 0, 0]), un = q.dreh(q.mal(fd, nk), [0, -1, 0]); for (let k = 0; k <= m; k++) { const t = k / m, bo = abs(sin(t * PI * (hint ? 2 : 3))); let x = v.p(p, ri, L0 * t); if (!vor) { x[1] = mi(b[1], boden(x[0], x[2]) + (F[1] - boden(F[0], F[2])) + BEIN.sohle + .10 * bo * (1 - t), auf(0, .28, t)); } if (griff > 0) { const g = griff * 1.9 * t, r = L0 / (griff * 1.9), y = v.p(v.p(p, ri, sin(g) * r), un, (1 - cos(g)) * r + (vor ? 0 : .3 * auf(0, .3, t))); x = v.mi(x, y, vor ? 1 : min(1, griff * 1.4)); } T.push(x); Q.push(mi(BEIN.zehR[0], BEIN.zehR[1], t) + BEIN.zehR[2] * bo); } if (!hint) mitten.push(T); schlauch(T, Q, GELB, .8); /* Kralle, stark gebogen */ const e = T[m], r2 = v.e(v.p(T[m], T[m - 1], -1)), l = hint ? BEIN.hinten[1] : BEIN.krallen[i], g0 = vor ? 0 : .6 * (1 - min(1, griff * 1.6)), C = [], CR = []; let y = v.p(un, r2, -v.k(un, r2)); y = v.e(v.l(y) > .1 ? y : v.x(r2, q.dreh(fd, [0, 0, 1]))); for (let k = 0; k <= 7; k++) { const t = k / 7, g = 1.6 * t - g0, p2 = v.p(v.p(e, r2, (sin(g) + sin(g0)) / 1.6 * l), y, (cos(g0) - cos(g)) / 1.6 * l); C.push(p2); CR.push(mi(BEIN.krallR[0], BEIN.krallR[1], pow(t, .9))); } schlauch(C, CR, KRALLE, 0); };
      /* Kletterfuß: BEIN.spiegel zählt die Zehenwinkel je Fuß nach außen, hinten[2] ist der Winkel der Hinterzehe, Länge 0 lässt sie weg */
      const sp = BEIN.spiegel ? (nr ? 1 : -1) : 1; BEIN.zehen.forEach(([w, l], i) => fuss(b, l, w * sp, false, i)); if (BEIN.hinten[0]) fuss(b, BEIN.hinten[0], (BEIN.hinten[2] ?? PI) * sp, true, 0); if (BEIN.schwimmhaut) for (let i = 0; i + 1 < mitten.length; i++) haut(mitten[i], mitten[i + 1], q.dreh(q.mal(fd, nk), [0, 1, 0])); }
    gl.bindVertexArray(vB); gl.bindBuffer(gl.ARRAY_BUFFER, bB); gl.bufferSubData(gl.ARRAY_BUFFER, 0, BV.subarray(0, n * 13)); if (!fertig) { gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bBD); gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER, 0, new Uint16Array(BD)); nB = BD.length; fertig = true; }
  }
  /* ---------- Zeichnen ---------- */
  const B = { art, nF: nF + NF, sonne: v.e([.35, .80, .62]), sf: [1.75, 1.66, 1.52], himmel: [.43, .46, .50], grund: [.15, .14, .11], hell: .92, dichte: 1, tS, uL: null, Dreiecke: 0, gelenke, FA };
  const Qf = new Float32Array(44), Tf = new Float32Array(44);
  B.zeichne = (h, kam, ziel = {}) => {
    const E = gelenke(h); schwingen(h, E); beine(E); gl.bindVertexArray(vS); gl.bindBuffer(gl.ARRAY_BUFFER, bS); gl.bufferSubData(gl.ARRAY_BUFFER, 0, FA); E.B.forEach((b, i) => { Qf.set(b.r, i * 4); Tf.set(b.t, i * 4); }); let tri = 0;
    const offen = auf(.05, .8, max(h.fl, h.fr)), SM = art.schatten, mitte = L.pkt(E.K, [mi(SM.mitte[0][0], SM.mitte[1][0], offen), mi(SM.mitte[0][1], SM.mitte[1][1], offen), 0]), WR = mi(SM.r[0], SM.r[1], offen), uL = M.mal(M.flach(WR, 1, WR * 2 + 60), M.blick(v.p(mitte, B.sonne, WR + 30), mitte)); B.uL = uL; B.letzte = E;
    const nimm = n => { const { p, u } = progs[n]; gl.useProgram(p); if (u.uQ) { gl.uniform4fv(u.uQ, Qf); gl.uniform4fv(u.uT, Tf); gl.uniform4fv(u.uAx, AXF); gl.uniform4fv(u.uF, FF); gl.uniform1f(u.uBe, mi(1, .40, klemm(h.schlank || 0))); } gl.uniformMatrix4fv(u.uV, false, kam.V); gl.uniformMatrix4fv(u.uL, false, uL); gl.uniform3fv(u.uAuge, kam.auge); gl.uniform3fv(u.uSonne, B.sonne); gl.uniform3fv(u.uSF, B.sf); gl.uniform3fv(u.uHimmel, B.himmel); gl.uniform3fv(u.uBoden, B.grund); gl.uniform1f(u.uAlles, B.hell); gl.uniform1f(u.uWasser, h.linie ?? -1e9); gl.uniform1i(u.uSch, 1); if (u.uTief) gl.uniform1f(u.uTief, 0); return u; };
    const netz = o => { gl.bindVertexArray(o.vao); gl.drawElements(gl.TRIANGLES, o.n, gl.UNSIGNED_SHORT, 0); tri += o.n / 3; }, baender = () => { gl.bindVertexArray(vS); gl.drawElementsInstanced(gl.TRIANGLES, g2.D.length, gl.UNSIGNED_SHORT, 0, NF); tri += NF * g2.D.length / 3; };
    const fest = u => { gl.uniform1f(u.uFest, 0); gl.uniform1f(u.uArt, 0); netz(HAUT); gl.uniform1f(u.uArt, 1); netz(FEST); gl.uniform1f(u.uFest, 2); netz({ vao: vB, n: nB }); };
    gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.CULL_FACE); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, null); gl.activeTexture(gl.TEXTURE0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fS); gl.viewport(0, 0, SG, SG); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2, 4); let u = nimm("haut"); gl.uniform1f(u.uTief, 1); fest(u); u = nimm("band"); gl.uniform1f(u.uTief, 1); baender(); gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.bindFramebuffer(gl.FRAMEBUFFER, ziel.fb || null); gl.viewport(ziel.x || 0, ziel.y || 0, ziel.w || gl.drawingBufferWidth, ziel.h || gl.drawingBufferHeight); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tS); gl.activeTexture(gl.TEXTURE0); if (ziel.vorher) ziel.vorher(uL, tS); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.CULL_FACE); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tS); gl.activeTexture(gl.TEXTURE0);
    u = nimm("haut"); fest(u); gl.uniform1f(u.uFest, 0); gl.uniform1f(u.uArt, 2); gl.uniform1f(u.uLid, h.lid); gl.uniform2f(u.uAR, art.auge.r, art.auge.pupille); gl.uniform1f(u.uGlanz, art.auge.glanz ?? 1); const ring = art.auge.ring; gl.uniform4f(u.uRing, ...(ring || [0, 0, 0]).map(c => (c / 255) ** 2.2), ring ? 1 : 0); gl.uniform1f(u.uRingAb, art.auge.ringab ?? .62); const li = c => { c /= 255; return c * c * (c * .305306 + .682171) + c * .0125229; }; gl.uniform3fv(u.uIris, art.auge.iris.map(li)); for (const a of AUGEN) { gl.uniform3fv(u.uAM, a.m); gl.uniform3fv(u.uX, a.x); gl.uniform3fv(u.uY, a.y); gl.uniform3fv(u.uZ, a.z); gl.uniform3fv(u.uXw, q.dreh(E.kopf.r, a.x)); gl.uniform3fv(u.uYw, q.dreh(E.kopf.r, a.y)); netz(a.o); }
    gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.enable(gl.BLEND); if (ziel.klar) gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); else gl.blendFuncSeparate(gl.ONE, gl.ZERO, gl.ONE, gl.ONE);
    nimm("band"); baender(); u = nimm("klein"); const zahl = floor(nF * B.dichte); gl.uniform1f(u.uPlust, h.plust); gl.uniform1f(u.uAtem, h.atem); gl.uniform1f(u.uKehle, h.kehle); gl.uniform1f(u.uBreit, 1 / sqrt(B.dichte)); gl.uniform3fv(u.uWind, h.wind); gl.bindVertexArray(vK); gl.drawElementsInstanced(gl.TRIANGLES, g1.D.length, gl.UNSIGNED_SHORT, 0, zahl); tri += zahl * g1.D.length / 3;
    gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.disable(gl.BLEND); gl.bindVertexArray(null); B.Dreiecke = tri; return E;
  };
  return B;
}
return { bild, vorab, haltung, huellen, tafel, M, v, q, L, auf, mi, klemm };
})();

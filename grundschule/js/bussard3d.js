/* Mäusebussard in 3D, eigenes Modell nach Fotos (gebaut in tools/bussard3d). WebGL 2, ohne Fremdbibliothek.
     Bussard3D.bild(gl, bin)     → B: B.zeichne(h, kam, ziel) zeichnet eine Haltung, B.gelenke(h) rechnet nur
     Bussard3D.haltung()         die Ruhehaltung, jede Bewegung ist eine Zahl
   Jede Schwungfeder, Decke und Steuerfeder hängt an Oberarm, Unterarm oder Hand und hat eine gefaltete und eine offene Lage.
   Maße in cm, Blick +x, oben +y, rechte Seite +z. Das Verhalten steht in js/bussard3d-leben.js. */
globalThis.Bussard3D = (() => {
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
  hv: 0, hh: 0, hs: 0,             // Kopf im Rumpfmaß verschieben: vor, hoch, zur Seite (cm)
  schnabel: 0, lid: 0, kehle: 0,   // Schnabel offen (Bogenmaß), Lid zu 0 bis 1, Kehle gebläht
  plust: 0, atem: 0, wind: [0, 0, 0],
  schwanz: 0, schwanzs: 0, faecher: 0, // Schwanz heben, seitlich, 0 zu bis 1 ganz gefächert
  fl: 0, fr: 0,                    // Flügel links und rechts: 0 angelegt, 1 offen
  al: 0, ar: 0, hl: 0, hr: 0,      // Arm und Hand gegen die Waagerechte (Bogenmaß, + nach oben)
  vl: 0, vr: 0, pl: 0, pr: 0,      // Verwindung (+ Vorderkante hoch), Pfeilung (+ Hand nach hinten)
  last: 0,                         // Durchbiegung der Schwungfedern nach oben
  haengt: [0, 0],                  // angelegter Flügel hängt (0 bis 1)
  flug: 0,                         // 1: Beine angezogen, Hals gestreckt
  fuss: null                       // zwei Fußpunkte [x, y, z, Richtung, Griff 0 bis 1, Fänge vor 0 bis 1]
});

/* ---------- Flügel: jede Feder mit gefalteter Lage auf der Körperseite und offener Lage in der Flügelfläche ----------
   gefaltet: u nach hinten entlang der Flügelachse, w quer nach oben, beides cm auf der Hülle, h Höhe darüber
   offen:    X nach hinten, Y nach außen ab Schulter, Winkel phi (0 = nach hinten, 90 = nach außen) */
const ACHSE0 = [3.4, 24.5], AD = [-.750, -.661], AN = [-.661, .750], G = PI / 180;
const tafel = (T, x) => { if (x <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (x <= T[i][0]) return mi(T[i - 1][1], T[i][1], auf(0, 1, (x - T[i - 1][0]) / (T[i][0] - T[i - 1][0])) * .35 + .65 * (x - T[i - 1][0]) / (T[i][0] - T[i - 1][0])); return T[T.length - 1][1]; };
/* Hülle des angelegten Flügels: Mitte, halbe Höhe und halbe Breite entlang der Achse */
const HM = [[-4, .2], [0, .1], [6, .0], [12, .2], [18, .5], [26, .4], [40, .3]], HH = [[-4, 5.6], [0, 6.7], [5, 7.2], [10, 6.9], [15, 5.9], [20, 4.8], [26, 3.9], [32, 3.3], [40, 2.9]], HB = [[-4, 5.4], [0, 7.3], [4, 7.9], [9, 7.7], [14, 6.6], [19, 5.2], [24, 4.1], [30, 3.2], [40, 2.3]];
function huelle(u, w, h) { const m = tafel(HM, u), H = tafel(HH, u), B = tafel(HB, u), a = klemm((w - m) / ((H + B) * .5), -.95, 1.42), s = sin(a), c = cos(a), y = m + s * (H + h), z = c * (B + h); return [ACHSE0[0] + AD[0] * u + AN[0] * y, ACHSE0[1] + AD[1] * u + AN[1] * y, z]; }
const ELLE = [4.6, 9], HANDG = [-2, 19.5], SPITZE = [.2, 28.2];
const FEDERN = (() => {
  const F = [], neu = (g, i, f, z, o, B, extra = {}) => F.push({ g, i, f, z, o, B, ...extra });
  const arm = f => { /* f 0 Handgelenk bis 1 Körper: Ansatz der Armschwingen */ const T = [[-.6, 19.6], [2.0, 14.6], [4.6, 9.4], [5.2, 5], [4.6, .8]], u = f * 4, i = min(3, floor(u)), t = u - i; return [mi(T[i][0], T[i + 1][0], t), mi(T[i][1], T[i + 1][1], t)]; }, vorn = Y => Y < 19.5 ? mi(-1.6, -3.4, auf(0, 12, Y)) : mi(-3.4, -.4, (Y - 19.5) / 9);
  const PL = [19.8, 21, 22.6, 24.6, 27, 29.2, 30.2, 29.4, 26.4, 20.5], PW = [11, 16, 22, 29, 37, 46, 55, 64, 73, 82];
  for (let i = 0; i < 10; i++) { const f = i / 9, zt = [25.5, 27.4, 29.4, 31.6, 33.8, 35.8, 37.4, 37.2, 35, 31][i]; neu(0, i, f, { a: [mi(9.5, 6.5, f), mi(-2.2, -4.0, f)], b: [zt, mi(-.2, -2.0, f)], h: .10 + .05 * f }, { p: [mi(HANDG[0] + 1.2, SPITZE[0], f), mi(HANDG[1] + .9, SPITZE[1], pow(f, .85))], w: PW[i], L: PL[i], h: .0 - .035 * i }, i > 4 ? 1.45 : 1.75, { finger: i > 4 ? 1 : 0 }); }
  const NA = 14; for (let i = 0; i < NA; i++) { const f = i / (NA - 1), s = auf(.70, 1, f); neu(i > 10 ? 6 : 1, i, f, { a: [mi(5.5, 10.5, f), mi(-3.9, 4.6, pow(f, .9))], b: [mi(25.0, 27.6, auf(0, .8, f)) - 3.4 * s, mi(-2.6, 4.2, pow(f, 1.1))], h: .34 + .055 * i }, { p: arm(f), w: mi(9, -7, f), L: mi(19.4, 18.8, f) - 5.6 * s + .9 * sin(PI * f), h: .02 + .03 * i }, 2.15); }
  /* Handdecken, Daumenfittich */ for (let i = 0; i < 10; i++) { const f = i / 9; neu(2, i, f, { a: [mi(5, 3.6, f), mi(-3.0, -4.3, f)], b: [mi(15.5, 13.5, f), mi(-3.1, -4.0, f)], h: .30 }, { p: [mi(HANDG[0] + .3, SPITZE[0] - .5, f), mi(HANDG[1] + .6, SPITZE[1] - .4, f)], w: mi(12, 78, pow(f, 1.1)), L: mi(8.8, 7.0, f), h: .30 }, 1.25, { art: 1 }); }
  for (let i = 0; i < 3; i++) neu(5, i, i / 2, { a: [2.8, -3.6 - .2 * i], b: [10 - 1.6 * i, -4.35 - .1 * i], h: .42 + .05 * i }, { p: [-2.7, 20.2 + .3 * i], w: 60 + 7 * i, L: 7.6 - 1.3 * i, h: .42 + .06 * i }, .95);
  /* große, mittlere, kleine Armdecken wie Dachziegel, innen über außen */
  const reihe = (n, art, z0, z1, L0, B, vo, hz, ho) => { for (let i = 0; i < n; i++) { const f = i / (n - 1), r = arm(f), x = mi(r[0], vorn(r[1]), vo); neu(2, i, f, { a: [z0(f), mi(-4.2, 5.4, f)], b: [z1(f), mi(-4.0, 5.2, f)], h: hz + .012 * i }, { p: [x, mi(r[1], r[1] * 1.03, vo)], w: mi(10, -6, f), L: L0 * mi(1, .82, auf(.7, 1, f)), h: ho }, B, { art }); } };
  reihe(14, 2, f => mi(4.5, 6.8, f), f => mi(14.6, 17.6, f) + .9 * sin(PI * f), 9.4, 1.55, .08, 1.10, .46);
  reihe(14, 3, f => mi(3.2, 4.8, f), f => mi(10.4, 13.2, f) + .7 * sin(PI * f), 6.6, 1.45, .30, 1.34, .60);
  for (let r = 0; r < 5; r++) reihe(13 - (r > 2 ? 1 : 0), 4 + r, f => mi(1.6 - r * 1.25, 2.6 - r * 1.1, f), f => mi(8.1 - r * 1.75, 10.2 - r * 1.8, f) + .5 * sin(PI * f), 5.0 - r * .45, 1.35 - .10 * r, .46 + r * .125, 1.50 + .07 * r, .66 - .05 * r);
  /* Unterflügeldecken, nur am offenen Flügel zu sehen */
  for (let r = 0; r < 5; r++) for (let i = 0; i < 14; i++) { const f = i / 13, a = arm(f), x = mi(a[0], vorn(a[1]), [.05, .28, .48, .68, .88][r]); neu(3, i, f, { a: [mi(5, 9, f), mi(-3, 4, f)], b: [mi(10, 14, f), mi(-3, 4, f)], h: .06 }, { p: [x, a[1]], w: mi(10, -6, f), L: [8.4, 6.2, 5, 4.4, 3.6][r], h: -.24 - .07 * r }, 1.45 - .08 * r, { art: r, unter: 1 }); }
  for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) { const f = i / 9; neu(3, i, f, { a: [mi(5, 4, f), mi(-3, -4, f)], b: [mi(12, 10, f), -3.6], h: .05 }, { p: [mi(HANDG[0] + .3 - r * .6, SPITZE[0] - .3 - r * .2, f), mi(HANDG[1] + .5, SPITZE[1] - .3, f)], w: mi(12, 78, pow(f, 1.1)), L: mi([8.2, 5.6, 3.6][r], [6.4, 4.4, 3][r], f), h: -.42 - .07 * r }, 1.25, { art: 5 + r, unter: 1 }); }
  return F;
})();
/* Schulterfedern: am Rumpf fest, liegen über dem Flügel */
const SCHULTER = (() => { const S = []; for (let r = 0; r < 5; r++) for (let i = 0; i < 6; i++) { const f = (i + (r % 2) * .5) / 5.5, u = -1.5 + r * 3.0; S.push({ a: [u + f * .8, mi(8.6, 4.6, f)], b: [u + mi(6.5, 8.2, r / 4) + f * 1.2, mi(8.0, 4.1, f) - .3], h: 1.95 - .10 * r - .05 * i, B: mi(1.45, 1.85, r / 4), r, i }); } return S; })();
const NFL = FEDERN.length, NS = SCHULTER.length, NST = 12, NF = NFL * 2 + NS * 2 + NST, FW = 20;

/* ---------- Schattierer ---------- */
const FARBE = `vec3 lin(vec3 c){return c*c*(c*.305306+.682171)+c*.0125229;}float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ra1(float x,float s){float i=floor(x),f=x-i;return mix(hs(vec2(i,s)),hs(vec2(i+1.,s)),f*f*(3.-2.*f));}`;
const KNOCHEN = `uniform vec4 uQ[11],uT[11];vec3 dr(vec4 q,vec3 p){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
void gelenk(int a,int b,float w,inout vec3 p,inout vec3 n,inout vec3 d){vec4 Q=uQ[a]*(1.-w)+uQ[b]*w*(dot(uQ[a],uQ[b])<0.?-1.:1.);Q=normalize(Q);p=mix(dr(uQ[a],p)+uT[a].xyz,dr(uQ[b],p)+uT[b].xyz,w);n=dr(Q,n);d=dr(Q,d);}`;
const LICHT = `uniform vec3 uSonne,uSF,uHimmel,uBoden,uAuge;uniform highp sampler2DShadow uSch;uniform float uAlles,uWasser;
float schat(vec3 s,float w){float r=0.,a=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*6.283;mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a));for(int i=0;i<7;i++){float f=float(i),k=sqrt((f+.5)/7.);r+=texture(uSch,vec3(s.xy+m*vec2(cos(f*2.4),sin(f*2.4))*k*w,s.z));}return r/7.;}
vec3 fuell(vec3 N,vec3 V){return vec3(.34,.33,.31)*(.25+.75*max(0.,dot(N,V)));}
vec3 ton(vec3 c){c=max(vec3(0),c*uAlles);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.94);float m=max(c.r,max(c.g,c.b));c*=(1.-exp(-m*1.2))/max(m,1e-4);c=pow(clamp(c,0.,1.),vec3(1./2.2));return mix(c,c*c*(3.-2.*c),.40);}`;
const V_KLEIN = `#version 300 es
precision highp float;layout(location=0)in vec2 a;layout(location=1)in vec4 iP;layout(location=2)in vec4 iN;layout(location=3)in vec4 iD;layout(location=4)in vec4 iC;layout(location=5)in vec4 iR;layout(location=6)in vec4 iM;layout(location=7)in vec4 iB;layout(location=8)in vec4 iX;
${KNOCHEN}${FARBE}uniform mat4 uV,uL;uniform vec3 uAuge,uWind;uniform float uPlust,uAtem,uKehle,uBreit;out vec2 u;out vec3 vN,vG,vD,vP,vS;flat out vec4 vC,vR,vM;flat out vec4 vE;out float vL;
void main(){vec3 p=iP.xyz*40.95875,n=normalize(iN.xyz),d=normalize(iD.xyz);float L=iP.w*13.1068,fall=iN.w,se=iD.w,f=a.y;
  vec3 q=cross(n,d);float pl=uPlust*(.55+.45*se),heb=iX.w*.30+.55*pl+uKehle*iX.z*.8,B=L*iX.x*uBreit;
  vec3 r=p+n*(.05+.05*abs(se)+pl*L*.10)+d*L*f*(1.-.10*pl)+n*(L*heb*f*(1.-.55*f)-fall*L*f*f*.85)+q*(a.x*B+se*.05*L*f*f)-n*a.x*a.x*B*.30;r+=n*uAtem*.10*smoothstep(28.,20.,p.y);
  vec3 t=normalize(d+n*(heb*(1.-1.1*f)-fall*1.7*f)),nn=normalize(n-d*(heb*(1.-1.1*f)-fall*1.7*f)+q*a.x*.45),g=n,t2=t,o=p;int A=int(iB.y*255.+.5),Z=int(iB.z*255.+.5);
  gelenk(A,Z,iB.w,r,nn,t);gelenk(A,Z,iB.w,o,g,t2);r+=uWind*L*f*f*(.6+.4*se);
  u=a;vN=nn;vG=g;vD=t;vP=r;vL=L;vC=vec4(lin(iC.rgb),iC.a);vR=vec4(lin(iR.rgb),iR.a);vM=vec4(lin(iM.rgb),floor(iM.a*10.2+.5));vE=vec4(se*.5+.5,iB.x*10.2,iX.y,iX.x);vec4 s=uL*vec4(r+g*.25,1.);vS=s.xyz*.5+.5;gl_Position=dot(g,normalize(uAuge-o))<-.45?vec4(2,2,2,1):uV*vec4(r,1.);}`;
const F_KLEIN = `#version 300 es
precision highp float;in vec2 u;in vec3 vN,vG,vD,vP,vS;flat in vec4 vC,vR,vM,vE;in float vL;out vec4 o;${FARBE}${LICHT}
void main(){if(vP.y<uWasser)discard;float x=u.x,ax=abs(x),y=u.y,z=vE.x,fr=vE.z;
  /* Umriss: Deckfeder rund, Pelzfeder schmal und ausgefranst */
  float rund=sqrt(max(0.,1.-pow(max(0.,(y-.60)/.40),2.2)))*(.35+.65*smoothstep(0.,.35,y)),spitz=(.35+.65*smoothstep(0.,.3,y))*pow(max(0.,1.-pow(y,2.2)),.75),pr=mix(rund,spitz,fr);
  float ba=(y-ax*mix(.34,.5,fr))*vL*7.+z*31.,k=floor(ba),fz=hs(vec2(k,floor(z*97.)+step(0.,x)*3.)),e=pr*(1.-fr*.34*fz)-ax,w=max(fwidth(ax),.02),sp=step(.93,hs(vec2(k*.5,z*51.)))*smoothstep(.45,.8,ax/max(pr,.05))*fr;
  float al=clamp(e/w+.5,0.,1.)*(1.-sp);if(al<.08)discard;
  float r=ax/max(pr,.05),lod=1.-smoothstep(.35,1.1,fwidth(ba)),st=mix(1.,.86+.28*ra1(ba,z*9.),lod);
  vec3 c=vC.rgb;float t=vM.w,m=0.;
  if(t>.5&&t<1.5){/* Strichfeder: dunkler Tropfen am Schaft */m=smoothstep(.62,.30,ax/max(.1,pr)*vE.y*.62+.25*smoothstep(.75,1.,y));}
  else if(t>1.5&&t<2.5){/* Querbänder, leicht gebogen */float s=y*vE.y-ax*ax*.45+z*.2;m=smoothstep(.10,.42,sin(s*6.2832));}
  else if(t>2.5){m=smoothstep(1.,.7,length(vec2(x*1.8,(y-.72)/.16)));}
  c=mix(c,vM.rgb,m);float ra=max(smoothstep(1.-vR.a*2.1,1.-vR.a*.7,r),smoothstep(1.-vR.a*1.2,1.-vR.a*.35,y));c=mix(c,vR.rgb,ra*step(.01,vR.a));
  c*=mix(1.,.55,smoothstep(.07,.02,ax)*smoothstep(.95,.3,y)*(1.-fr)*lod);c*=st*mix(.50,1.06,smoothstep(.12,.72,y));
  vec3 V=normalize(uAuge-vP),N=normalize(mix(normalize(vN),normalize(vG),.35+.3*fr));if(dot(N,V)<-.3)N=-N;vec3 T=normalize(vD+cross(vG,vD)*x*.7);float nl=dot(N,uSonne),th=dot(T,uSonne),s=schat(vS,.0045),di=mix(clamp((nl+.25)/1.25,0.,1.),clamp(nl+.3,0.,1.)*sqrt(max(0.,1.-th*th)),.35*fr);
  vec3 li=(uSF*di*s+(mix(uBoden,uHimmel,N.y*.5+.5)*1.15+fuell(N,V)))*mix(.35,1.,vC.a);float ri=pow(1.-abs(dot(normalize(vG),V)),3.);li+=uHimmel*ri*.35*vC.a;vec3 H=normalize(uSonne+V);float tv=dot(T,H),gl=pow(sqrt(max(0.,1.-tv*tv)),36.)*max(0.,nl)*s;
  o=vec4(ton(c*li+uSF*gl*.022*(1.-fr*.6)*st),al);}`;
/* Große Federn: gebogenes Band. iA Ansatz und Länge, iD Richtung und halbe Breite, iN Fläche und Biegung, iE Gruppe, Nummer, Art, Zufall, iF seitlicher Schwung, Falt, Finger, Seite */
const V_BAND = `#version 300 es
precision highp float;layout(location=0)in vec2 a;layout(location=1)in vec4 iA;layout(location=2)in vec4 iD;layout(location=3)in vec4 iN;layout(location=4)in vec4 iE;layout(location=5)in vec4 iF;uniform mat4 uV,uL;uniform float uTief;out vec2 u;out vec3 vN,vD,vP,vS;flat out vec4 vE,vF;out float vL;
void main(){float f=a.y,L=iA.w,B=iD.w;vec3 d=iD.xyz,n=iN.xyz,q=cross(n,d);float se=iF.w;
  /* Außenfahne schmal, Innenfahne breit: x>0 ist außen */float br=a.x>0.?mix(1.,.62,step(iE.x,1.5)):1.;float x=a.x*B*br;
  vec3 r=iA.xyz+d*L*f+n*iN.w*L*f*f+q*se*(x+iF.x*L*f*f)-n*(a.x*a.x*B*.16+.0*f);vec3 t=normalize(d+n*2.*iN.w*f+q*se*2.*iF.x*f);vN=normalize(cross(t,q*se)*se*-1.+0.*n);vN=normalize(n-d*2.*iN.w*f+q*se*a.x*.30);vD=t;vP=r;u=a;vE=iE;vF=iF;vL=L;vec4 s=uL*vec4(r,1.);vS=s.xyz*.5+.5;gl_Position=uTief>.5?s:uV*vec4(r,1.);}`;
const F_BAND = `#version 300 es
precision highp float;in vec2 u;in vec3 vN,vD,vP,vS;flat in vec4 vE,vF;in float vL;out vec4 o;uniform float uTief;${FARBE}${LICHT}
const vec3 DU=vec3(.036,.022,.014),BR=vec3(.082,.050,.030),HE=vec3(.235,.150,.092),SW=vec3(.012,.010,.009),WE=vec3(.80,.74,.64),CR=vec3(.60,.47,.32);
float band(float y,float n,float b,float z){float s=y*n+z*.15,w=fwidth(s)+.06,k=abs(fract(s)-.5);return smoothstep(b*.5+w,b*.5-w,k);}
void main(){float g=vE.x,x=u.x,ax=abs(x),y=u.y,z=vE.w,i=vE.y,ar=vE.z,falt=vF.y;
  /* Umriss */float rd=g<.5?.30:g<1.5?.24:g<2.5?.42:g<3.5?.45:g<4.5?.13:.35,pr=(.30+.70*smoothstep(0.,.16,y))*sqrt(max(0.,1.-pow(max(0.,(y-1.+rd)/rd),2.4)));
  if(vF.z>.5)pr*=mix(1.,x>0.?.60:.56,smoothstep(.40,.60,y))*mix(1.,.72,smoothstep(.8,1.,y));
  float ba=(y*vL-ax*vD.x*0.-ax*.9)*3.2+z*40.,w=max(fwidth(ax),.012),kerb=step(.965,hs(vec2(floor(ba*.35),z*77.)))*smoothstep(.55,.9,ax/max(pr,.05)),al=clamp((pr-ax)/w+.5,0.,1.)*(1.-kerb*.9);if(al<.1)discard;if(uTief>.5){if(al<.5)discard;o=vec4(1);return;}
  vec3 V=normalize(uAuge-vP),N=normalize(vN);bool un=dot(N,V)<0.;if(vF.y<.35)un=vE.x>2.5&&vE.x<3.5;if(vE.x>3.5&&vE.x<4.5)un=dot(N,V)<0.;if(dot(N,V)<0.)N=-N;
  float r=ax/max(pr,.05),lod=1.-smoothstep(.35,1.2,fwidth(ba)),st=mix(1.,.88+.24*ra1(ba,z*9.),lod),en=1.-y,kr=max(r,smoothstep(.72,1.,y)*.98);vec3 c;float glz=1.;
  if(g<.5){/* Handschwingen */float fin=vF.z,ab=mix(.80,.50,fin);if(un){c=mix(WE*1.05,WE*.72,.35*(1.-fin));c=mix(c,vec3(.26,.22,.18),band(y,8.5,.30,z)*(1.-fin*.75)*.75);c=mix(c,SW*2.2,smoothstep(ab-.03,ab+.05,y+.04*ax));c=mix(c,vec3(.10,.085,.075),step(0.,x)*.65*smoothstep(.2,.5,y)*fin);}else{c=mix(BR*.8,HE*.75,step(x,0.)*.35*(1.-smoothstep(.3,.7,y)));c=mix(c,DU*.7,band(y,8.,.36,z)*.7);c=mix(c,SW*1.3,smoothstep(ab-.25,ab+.08,y));}}
  else if(g<1.5||g>5.5){/* Armschwingen und Schirmfedern */if(un){c=mix(WE*.86,CR*.8,.25);c=mix(c,vec3(.17,.135,.105),band(y,6.5,.34,z)*.85);c=mix(c,DU*1.4,smoothstep(.80,.85,y));c=mix(c,WE*.8,smoothstep(.975,.995,y));}else{c=mix(BR*.92,BR*1.25,.5+.5*sin(z*20.));c=mix(c,DU*.75,band(y,7.,.36,z)*mix(.75,.35,step(5.5,g)));c=mix(c,DU*.6,smoothstep(.84,.90,y)*.6);c=mix(c,HE*1.15,smoothstep(.86,.98,kr)*mix(.55,.8,smoothstep(.5,1.,y)));}}
  else if(g<2.5){/* Oberflügeldecken: dunkle Mitte, heller Saum */float k=clamp((ar-1.)/7.,0.,1.);c=mix(DU*1.15,BR*1.05,.35+.4*hs(vec2(z,3.)));c=mix(c,BR*1.7,smoothstep(.30,.95,r)*.45*smoothstep(.3,.9,y));if(ar<1.5)c=mix(DU*.9,DU*1.3,r);float sa=mix(.13,.17,k);c=mix(c,HE*mix(1.35,1.1,hs(vec2(z,8.))),smoothstep(1.-sa,1.-sa*.35,max(r*.985,smoothstep(.60,1.,y)))*(ar<1.5?.4:.85));}
  else if(g<3.5){/* Unterflügeldecken, dunkler Fleck am Handgelenk */if(ar<.5){c=WE*.82;c=mix(c,vec3(.20,.15,.11),band(y,5.,.36,z)*.8);}else if(ar<4.5){c=mix(BR*1.5,HE*.95,hs(vec2(z,5.)));c=mix(c,CR*1.05,max(smoothstep(.55,.9,r),smoothstep(.75,.95,y))*.75);c=mix(c,CR*1.1,band(y,3.,.3,z)*.5);}else if(ar<5.5){c=mix(WE*.95,DU*.8,smoothstep(.42,.55,y)*mix(1.,.55,vE.y/9.));}else c=mix(BR*1.2,CR,smoothstep(.6,.95,r)*.6);}
  else if(g<4.5){/* Schwanz */float b=band(y,10.5,.40,z*.3);if(un){c=mix(WE*.80,CR*.7,.22);c=mix(c,vec3(.20,.155,.12),b*.8*smoothstep(.05,.2,y));c=mix(c,vec3(.09,.066,.05),smoothstep(.84,.87,y));}else{c=mix(HE*.62,BR*1.3,.3+.4*ax);c=mix(c,DU*.95,b*.85);c=mix(c,DU*.7,smoothstep(.86,.89,y));}c=mix(c,CR*.9,smoothstep(.965,.99,y));}
  else if(g<5.5)c=un?DU*1.6:mix(DU*.9,BR*.8,r);
  c*=mix(1.,.45,smoothstep(.055,.02,ax)*smoothstep(1.,.5,y)*(g<2.5||g>5.5?.9:.5));if(un)c=mix(c,mix(c,vec3(.55,.48,.38),.6),smoothstep(.04,.015,ax)*step(g,1.5));c*=st*mix(.55,1.05,smoothstep(.10,.60,y))*mix(1.,.86,smoothstep(.2,1.,-x)*(un?0.:1.));
  vec3 T=normalize(vD+cross(N,vD)*x*.7);float nl=dot(N,uSonne),s=schat(vS+vec3(0,0,-.0022),.0032),di=clamp((nl+.15)/1.15,0.,1.);
  /* Gegenlicht scheint durch die offene Schwinge */float durch=max(0.,-nl)*.55*falt*step(.5,1.-step(1.5,g)*(1.-step(3.5,g)));vec3 li=uSF*(di*s+durch*mix(.5,1.,s))+mix(uBoden,uHimmel,N.y*.5+.5)*1.1+fuell(N,V);float ri=pow(1.-abs(dot(N,V)),4.);li+=uHimmel*ri*.4;
  vec3 H=normalize(uSonne+V);float tv=dot(T,H),gl=pow(sqrt(max(0.,1.-tv*tv)),48.)*max(0.,nl)*s;o=vec4(ton(c*li+uSF*gl*.035*st*glz+uHimmel*ri*.02),al);}`;
/* Haut, Schnabel, Beine, Augen */
const V_HAUT = `#version 300 es
precision highp float;layout(location=0)in vec3 iP;layout(location=1)in vec3 iN;layout(location=2)in vec4 iC;layout(location=3)in vec3 iB;${KNOCHEN}${FARBE}uniform mat4 uV,uL;uniform float uTief,uFest;out vec3 vN,vP,vC,vS,vO;out float vA;
void main(){vec3 p=iP,n=iN,d=iN;vO=p;if(uFest<1.5)gelenk(int(iB.x+.5),int(iB.y+.5),iB.z,p,n,d);vP=p;vN=n;vC=lin(iC.rgb);vA=iC.a;vec4 s=uL*vec4(p+n*.12,1.);vS=s.xyz*.5+.5;gl_Position=(uTief>.5?uL:uV)*vec4(p,1.);}`;
const F_HAUT = `#version 300 es
precision highp float;in vec3 vN,vP,vC,vS,vO;in float vA;out vec4 o;uniform float uArt,uLid;uniform vec3 uX,uY,uZ,uAM,uIris;uniform vec2 uAR;${FARBE}${LICHT}
void main(){if(vP.y<uWasser)discard;vec3 N=normalize(vN),V=normalize(uAuge-vP);if(dot(N,V)<0.)N=-N;float s=schat(vS,.004);vec3 c=vC,H=normalize(uSonne+V);float sp=0.,gl=0.,ao=1.;
  if(uArt<.5){ao=vA*.7;}
  else if(uArt<1.5){/* Horn und Haut */if(vA<.95){float y=vA*22.,r=abs(fract(y)-.5)*2.;c*=mix(.66,1.06,smoothstep(.0,.30,r));N=normalize(N+vec3(0,1,0)*(fract(y)-.5)*.5);sp=pow(max(0.,dot(N,H)),22.)*.12;}else{float dk=1.-smoothstep(.03,.25,dot(c,vec3(.33)));sp=pow(max(0.,dot(N,H)),mix(24.,60.,dk))*mix(.16,.38,dk);}gl=.10;}
  else{/* Auge */vec3 e=vO-uAM,l=vec3(dot(e,uX),dot(e,uY),dot(e,uZ))/uAR.x;float ir=length(l.xy),pu=uAR.y*.78,wi=atan(l.y,l.x);vec3 i=uIris*mix(.75,1.35,ra1(wi*14.,3.))*mix(1.5,.55,smoothstep(.45,.80,ir))*mix(.75,1.25,smoothstep(.5,-.6,l.y));c=mix(vec3(.004),i,smoothstep(pu-.02,pu+.02,ir));c*=smoothstep(.88,.78,ir);
    vec3 R=reflect(-V,N);float fr=.05+.7*pow(1.-max(0.,dot(N,V)),5.);vec3 um=mix(uBoden*.4,uHimmel*1.6,smoothstep(-.3,.5,R.y));vec3 li=uSF*(max(0.,dot(N,uSonne))*.8*s+.15)+uHimmel*.8;/* Lichtpunkt */float lp=smoothstep(.975,.988,dot(N,normalize(V+vec3(0.,.42,0.)+cross(V,vec3(0,1,0))*.28)));vec3 k=c*li+um*fr*.7+vec3(1.,.98,.95)*lp*1.6;
    /* Schatten des Oberlids, Lid schließt von unten und oben */k*=mix(.35,1.,smoothstep(.62,.25,l.y));float zu=max(smoothstep(-.02,.02,l.y-mix(.80,.12,uLid)),smoothstep(-.02,.02,mix(-1.,.12,uLid)-l.y));vec3 lc=vec3(.16,.14,.115)*(li*.8+.2);k=mix(k,lc,zu*step(.02,uLid));o=vec4(ton(k),1.);return;}
  float nl=clamp((dot(N,uSonne)+.10)/1.10,0.,1.);vec3 li=(uSF*nl*s+mix(uBoden,uHimmel,N.y*.5+.5)*1.1+fuell(N,V))*ao;float fr=pow(1.-max(0.,dot(N,V)),4.);o=vec4(ton(c*li+uSF*sp*s*2.+uHimmel*fr*gl),1.);}`;
const PROG = { klein: [V_KLEIN, F_KLEIN], band: [V_BAND, F_BAND], haut: [V_HAUT, F_HAUT] };
const starte = (gl, a, b) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, a], [gl.FRAGMENT_SHADER, b]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); p["s" + t] = h; } gl.linkProgram(p); return p; };
const vorab = gl => Object.fromEntries(Object.entries(PROG).map(([n, x]) => [n, { p: starte(gl, ...x) }]));

function bild(gl, bin, _, wahl = {}) {
  const dv = new DataView(bin), by = new Uint8Array(bin), nJ = dv.getUint32(0, true), art = JSON.parse(new TextDecoder().decode(by.subarray(4, 4 + nJ))), { nF, nV, nD, nP, nI, FB, SK } = art, boden = wahl.boden || (() => 0), progs = wahl.progs || {};
  for (const n in PROG) if (!progs[n]?.u) { const p = progs[n]?.p || starte(gl, ...PROG[n]); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(n + ": " + gl.getProgramInfoLog(p) + gl.getShaderInfoLog(p["s" + gl.VERTEX_SHADER]) + gl.getShaderInfoLog(p["s" + gl.FRAGMENT_SHADER])); const u = {}; for (let i = 0, k = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < k; i++) { const x = gl.getActiveUniform(p, i).name; u[x.replace("[0]", "")] = gl.getUniformLocation(p, x); } progs[n] = { p, u }; }
  const buf = (d, z = gl.ARRAY_BUFFER, w = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(z, b); gl.bufferData(z, d, w); return b; }, at = (i, n, t, norm, st, o, div = 0) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, t, norm, st, o); gl.vertexAttribDivisor(i, div); };
  const gitter = (n, m) => { const P = [], D = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) P.push(i / n * 2 - 1, j / m); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; D.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1); } return { P: new Float32Array(P), D: new Uint16Array(D) }; };
  let o = 4 + nJ; const g1 = gitter(2, 4), vK = gl.createVertexArray(); gl.bindVertexArray(vK); buf(g1.P); at(0, 2, gl.FLOAT, false, 0, 0); buf(g1.D, gl.ELEMENT_ARRAY_BUFFER); buf(by.subarray(o, o + nF * FB)); at(1, 4, gl.SHORT, true, FB, 0, 1); at(2, 4, gl.BYTE, true, FB, 8, 1); at(3, 4, gl.BYTE, true, FB, 12, 1); for (let i = 0; i < 5; i++) at(4 + i, 4, gl.UNSIGNED_BYTE, true, FB, 16 + i * 4, 1); o += nF * FB;
  /* feste Netze: Ort 3, Normale 3, Farbe 4, Knochen a, b, Anteil */
  const netzVon = (n, lies, D) => { const f = new Float32Array(n * 13); for (let i = 0; i < n; i++) f.set(lies(i), i * 13); const vao = gl.createVertexArray(); gl.bindVertexArray(vao); buf(f); at(0, 3, gl.FLOAT, false, 52, 0); at(1, 3, gl.FLOAT, false, 52, 12); at(2, 4, gl.FLOAT, false, 52, 24); at(3, 3, gl.FLOAT, false, 52, 40); buf(D, gl.ELEMENT_ARRAY_BUFFER); return { vao, n: D.length }; };
  const oV = o, HAUT = netzVon(nV, i => { const k = oV + i * 16; return [0, 2, 4].map(x => dv.getInt16(k + x, true) / 800).concat([8, 9, 10].map(x => dv.getInt8(k + x) / 127), [12, 13, 14, 15].map(x => by[k + x] / 255), [by[k + 6], by[k + 11], by[k + 7] / 255]); }, new Uint16Array(bin.slice(oV + nV * 16, oV + nV * 16 + nD * 2))); o += nV * 16 + Math.ceil(nD / 2) * 4;
  const oP = o, FEST = netzVon(nP, i => { const k = j => dv.getFloat32(oP + i * 40 + j * 4, true); return [0, 1, 2, 3, 4, 5, 6, 7, 8].map(k).concat(1, k(9), k(9), 0); }, new Uint16Array(bin.slice(oP + nP * 40, oP + nP * 40 + nI * 2)));
  const AUGEN = [1, -1].map(s => { const A = art.auge, m = [A.m[0], A.m[1], s * A.m[2]], z = v.e([A.n[0], A.n[1], s * A.n[2]]), x = v.e(v.x([0, 1, 0], z)), y = v.x(z, x), n = 24, P = [], D = []; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const a = PI * j / n, b = 2 * PI * i / n; P.push([sin(a) * cos(b), cos(a), sin(a) * sin(b)]); } for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; D.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1); } return { m, x, y, z, o: netzVon(P.length, i => [...v.p(m, P[i], A.r), ...P[i], 0, 0, 0, 1, 6, 6, 0], new Uint16Array(D)) }; });
  /* Beine: Schläuche, je Bild neu */
  const RING = 10, BV = new Float32Array(13 * 2400), BD = []; let nB = 0, fertig = false; const vB = gl.createVertexArray(); gl.bindVertexArray(vB); const bB = buf(BV.byteLength, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); at(0, 3, gl.FLOAT, false, 52, 0); at(1, 3, gl.FLOAT, false, 52, 12); at(2, 4, gl.FLOAT, false, 52, 24); at(3, 3, gl.FLOAT, false, 52, 40); const bBD = buf(new Uint16Array(24000), gl.ELEMENT_ARRAY_BUFFER, gl.DYNAMIC_DRAW);
  const g2 = gitter(4, 9), vS = gl.createVertexArray(); gl.bindVertexArray(vS); buf(g2.P); at(0, 2, gl.FLOAT, false, 0, 0); buf(g2.D, gl.ELEMENT_ARRAY_BUFFER); const FA = new Float32Array(NF * FW), bS = buf(FA.byteLength, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); for (let i = 0; i < 5; i++) at(1 + i, 4, gl.FLOAT, false, FW * 4, i * 16, 1); gl.bindVertexArray(null);
  const SG = wahl.schatten || 1536, tS = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tS); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, SG, SG, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null); for (const [k, w] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, w);
  const alt = gl.getParameter(gl.FRAMEBUFFER_BINDING), fS = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fS); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tS, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, alt);

  /* ---------- Gelenke ---------- */
  const A0 = [...SK.HALS_A, 0], H0 = [...SK.HALS_H, 0], TA = [...SK.HALS_TA, 0], TH = [...SK.HALS_TH, 0], HU = [...SK.HUEFTE, 0], T0 = v.l(v.p(SK.FERSE, SK.KNIE, -1)), LAUF = v.l(v.p(SK.FUSS, SK.FERSE, -1));
  const bogen = (H, tH, t) => { const l = v.l(v.p(H, A0, -1)) / 3, a = 1 - t, P1 = v.p(A0, TA, l), P2 = v.p(H, tH, -l), p = [0, 1, 2].map(i => a * a * a * A0[i] + 3 * a * a * t * P1[i] + 3 * a * t * t * P2[i] + t * t * t * H[i]), d = [0, 1, 2].map(i => a * a * (P1[i] - A0[i]) + 2 * a * t * (P2[i] - P1[i]) + t * t * (H[i] - P2[i])); return [p, v.e(d)]; };
  const HR = [1, 2, 3, 4, 5].map(i => bogen(H0, TH, i / 6));
  function gelenke(h) {
    const E = {}, rd = q.a(0, 1, 0, h.dreh), rk = q.mal(q.mal(rd, q.a(0, 0, 1, h.nick)), q.a(1, 0, 0, h.roll)), hv = q.dreh(rd, [HU[0], 0, 0]), ort = [h.x + hv[0], (h.bodenlos ? 0 : boden(h.x, h.z)) + h.y + HU[1] - h.duck, h.z + hv[2]], K = { r: rk, t: v.p(ort, q.dreh(rk, HU), -1) }; E.K = K; E.rd = rd;
    /* Kopf zur Standrichtung ausgerichtet: bleibt ruhig, wenn sich der Rumpf neigt */
    const lokal = q.mal(q.inv(q.mal(q.a(0, 0, 1, h.nick), q.a(1, 0, 0, h.roll))), q.mal(q.mal(q.a(0, 1, 0, h.kd), q.a(0, 0, 1, h.kn)), q.a(1, 0, 0, h.kr)));
    const H = v.p(H0, [h.hv, h.hh, h.hs]), kopf = { r: lokal, t: v.p(H, q.dreh(lokal, H0), -1) }; let tH = q.dreh(lokal, TH); tH = v.e(v.mi(tH, v.e(v.p(H, A0, -1)), .45));
    const B = [{ r: [0, 0, 0, 1], t: [0, 0, 0] }]; for (let i = 1; i <= 5; i++) { const t = i / 6, [p0, d0] = HR[i - 1], [p, d] = bogen(H, tH, t), dw = q.a(d[0], d[1], d[2], h.kd * auf(.02, 1.05, t)), r = q.mal(dw, q.von(d0, d)); B.push({ r, t: v.p(p, q.dreh(r, p0), -1) }); } B.push(kopf);
    const KI = [...SK.KIEFER, 0], uk = q.mal(lokal, q.a(0, 0, 1, -h.schnabel)); B.push({ r: uk, t: v.p(L.pkt(kopf, KI), q.dreh(uk, KI), -1) });
    /* Beine: Fuß steht, Knie sitzt im Rumpf, die Ferse ergibt sich aus zwei Längen */
    E.bein = []; const inv = q.inv(rk); for (const s of [1, -1]) { const F = h.fuss ? h.fuss[s > 0 ? 0 : 1] : (() => { const o = q.dreh(rd, [SK.FUSS[0] - .5 * s, 0, SK.FUSS[2] * s]); return [h.x + o[0], boden(h.x + o[0], h.z + o[2]), h.z + o[2], h.dreh, 0, 0]; })(), kl = [SK.KNIE[0] - 2.2 * h.flug, SK.KNIE[1] + .6 * h.flug, SK.KNIE[2] * s * (1 - .12 * h.flug)], knie = L.pkt(K, kl), fuss = [F[0], F[1] + SK.FUSS[1], F[2]], ab = v.p(fuss, knie, -1); let l = v.l(ab), a = T0, b = LAUF; const r = v.m(ab, 1 / (l || 1)); if (l > (a + b) * .995) { const k = l / ((a + b) * .995); a *= k; b *= k; } if (l < abs(a - b) * 1.02 + .05) l = abs(a - b) * 1.02 + .05;
      const c = klemm((a * a + l * l - b * b) / (2 * a * l), -1, 1), ho = a * sqrt(max(0, 1 - c * c)); let hin = q.dreh(rk, [-1, .1, 0]); hin = v.e(v.p(hin, r, -v.k(hin, r))); const ferse = v.p(v.p(knie, r, a * c), hin, ho), D0 = v.e(v.p([SK.FERSE[0], SK.FERSE[1], SK.FERSE[2] * s], [SK.KNIE[0], SK.KNIE[1], SK.KNIE[2] * s], -1)), D1 = v.e(q.dreh(inv, v.p(ferse, knie, -1))), br = q.von(D0, D1); B.push({ r: br, t: v.p(kl, q.dreh(br, [SK.KNIE[0], SK.KNIE[1], SK.KNIE[2] * s]), -1) }); E.bein.push({ ferse, fuss, F, knie }); }
    const SCH = [...SK.SCHWANZ, 0], qs = q.mal(q.a(0, 1, 0, h.schwanzs), q.a(0, 0, 1, -h.schwanz)); E.schwanz = { r: qs, t: v.p(SCH, q.dreh(qs, SCH), -1) }; B.push(E.schwanz); E.lokal = B; E.B = B.map(b => L.mal(K, b)); E.kopf = E.B[6]; return E;
  }
  /* ---------- große Federn ---------- */
  function schwingen(h, E) {
    let j = 0; const K = E.K, setz = (R, Le, D, B, N, bi, g, i, ar, z, sw, falt, fin, s) => { const r = L.pkt(K, R), d = q.dreh(K.r, D), n = q.dreh(K.r, N), o = j++ * FW; FA[o] = r[0]; FA[o + 1] = r[1]; FA[o + 2] = r[2]; FA[o + 3] = Le; FA[o + 4] = d[0]; FA[o + 5] = d[1]; FA[o + 6] = d[2]; FA[o + 7] = B; FA[o + 8] = n[0]; FA[o + 9] = n[1]; FA[o + 10] = n[2]; FA[o + 11] = bi; FA[o + 12] = g; FA[o + 13] = i; FA[o + 14] = ar; FA[o + 15] = z; FA[o + 16] = sw; FA[o + 17] = falt; FA[o + 18] = fin; FA[o + 19] = s; };
    const orth = (n, d) => v.e(v.p(n, d, -v.k(n, d)));
    /* gefaltete Lage aus der Hülle: Ansatz, Mitte und Spitze liegen auf ihr */
    const gefaltet = (a, b, hh, ha) => { const R = huelle(a[0], a[1] - ha * 1.2, hh - .25), T = huelle(b[0] - ha * .8, b[1] - ha * 2.4, hh), m0 = huelle((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - ha * 1.8, hh), S = v.p(T, R, -1), Le = v.l(S), m = v.p(m0, v.m(v.p(R, T), .5), -1), /* Parabel durch drei Punkte */ D = v.p(S, m, 4), dl = v.e(D), aus = v.e([AN[0] * .15, AN[1] * .15, 1]); let N = orth(v.p(m, v.m(aus, .6)), dl); const w = (a[1] + b[1]) / 2 / 6.5; N = orth([AN[0] * sin(w), AN[1] * sin(w), cos(w)], dl); return { R, L: v.k(S, dl), D: dl, N, bi: -4 * v.k(m, N) / Le }; };
    for (const s of [1, -1]) {
      const t = klemm(s > 0 ? h.fr : h.fl, 0, 1.05), arm = s > 0 ? h.ar : h.al, hand = s > 0 ? h.hr : h.hl, vw = s > 0 ? h.vr : h.vl, pf = s > 0 ? h.pr : h.pl, ha = (h.haengt ? h.haengt[s > 0 ? 0 : 1] : 0) * (1 - t), zz = p => [p[0], p[1], p[2] * s];
      /* offene Fläche: Schulter am Rumpf, Arm und Hand mit eigener Neigung, dazwischen weich */
      const S0 = v.p([ACHSE0[0] + AD[0] * 2.2 + AN[0] * 3.4, ACHSE0[1] + AD[1] * 2.2 + AN[1] * 3.4, 4.1], [0, 0, 0]), hin = [AD[0], AD[1], 0], ob = [AN[0], AN[1], 0], NY = 30, LY = [[0, 0]]; const wink = Y => mi(arm, hand, auf(12, 25, Y)); for (let i = 1; i <= NY; i++) { const w = wink(i - .5), p = LY[i - 1]; LY.push([p[0] + cos(w), p[1] + sin(w)]); }
      const eben = (X, Y, hh) => { const y = klemm(Y, 0, NY - .001), i = floor(y), f = y - i, a = v.mi([...LY[i], 0], [...LY[i + 1], 0], f), w = wink(Y), n0 = v.p(v.m([0, 0, 1], -sin(w)), ob, cos(w)), tw = vw * (.4 + .6 * auf(0, 26, Y)), x = v.p(v.m(hin, cos(tw)), n0, -sin(tw)), n = v.p(v.m(n0, cos(tw)), hin, sin(tw)), /* Hand nach hinten schwenken */ pw = pf * auf(15, 23, Y), dx = pw ? (Y - 19.5) * sin(pw) * auf(15, 23, Y) : 0, dy = Y > 19.5 ? (Y - 19.5) * (cos(pw) - 1) : 0, aus = v.p(v.m([0, 0, 1], cos(w)), ob, sin(w)), /* vorn gewölbt */ wo = .085 * X - .006 * X * X; return { p: v.p(v.p(v.p(v.p(v.p(S0, [0, 0, 1], a[0]), ob, a[1]), x, X + dx), aus, dy), n, hh - wo + .3), x, n, aus, pw }; };
      for (let k = 0; k < NFL; k++) { const f = FEDERN[k], z = (k * .6180339) % 1; if (f.unter && t < .12) { j++; FA.fill(0, (j - 1) * FW, j * FW); continue; }
        const a = t < .999 ? gefaltet(f.z.a, f.z.b, f.z.h, ha) : null; let R, D, N, Le, bi; if (t > .001) { const o = eben(f.o.p[0], f.o.p[1], f.o.h), w = f.o.w * G * (1 - .25 * (1 - min(1, t)) * (f.g === 0 ? 1 : 0)) - o.pw * (f.o.w > 8 ? 1 : 0); let d = v.p(v.m(o.x, cos(w)), o.aus, sin(w)); d = v.e(v.p(d, o.n, -.05)); const n = orth(o.n, d), b2 = (f.g === 0 ? h.last * mi(.35, 1, f.f) : f.g === 1 ? h.last * .25 : 0) - (f.g === 1 ? .035 : 0) + (f.unter ? .02 : 0); if (a) { const e = auf(0, 1, t); R = v.p(v.mi(a.R, o.p, e), [0, 0, 1], sin(PI * e) * 1.5); D = v.e(v.mi(a.D, d, e)); N = orth(v.mi(a.N, n, e), D); Le = mi(a.L, f.o.L, e); bi = mi(a.bi, b2, e); } else { R = o.p; D = d; N = n; Le = f.o.L; bi = b2; } } else { R = a.R; D = a.D; N = a.N; Le = a.L; bi = a.bi; }
        setz(zz(R), Le, zz(D), f.B * (f.unter ? auf(.12, .5, t) : 1), zz(N), bi, f.g, f.i, f.art || 0, z, f.g === 0 ? .03 : f.g === 1 ? -.02 : 0, t, f.finger ? t : 0, s); }
      for (const S of SCHULTER) { const e = auf(0, 1, t), a = gefaltet(S.a, S.b, S.h * (1 - .55 * e), 0); setz(zz(a.R), a.L, zz(a.D), S.B, zz(a.N), a.bi, 2, S.i, 5, ((S.r * 7 + S.i) * .37 + .1) % 1, 0, 0, 0, s); }
    }
    /* Schwanz: zwölf Federn, die mittleren liegen oben */
    const X = [AD[0] * .97, AD[1] * 1.05, 0], sr = E.schwanz, fa = h.faecher; for (let i = 0; i < NST; i++) { const s = i % 2 ? 1 : -1, k = floor(i / 2), f = (k + .5) / 6, w = s * f * mi(5, 62, fa) * G, r0 = [SK.SCHWANZ[0] + .3 * 0, SK.SCHWANZ[1], s * f * 1.5], ob = v.e([AN[0], AN[1], 0]), x = v.e(X), d = v.p(v.m(x, cos(w)), [0, 0, 1], sin(w)), n = orth(v.p(ob, [0, 0, 1], s * f * mi(.55, .12, fa)), d), R = v.p(r0, ob, .55 - k * .10 - (s > 0 ? .04 : 0)); setz(L.pkt(sr, R), 22 - .28 * k * k * .5, q.dreh(sr.r, d), 1.95, q.dreh(sr.r, n), -.03, 4, k, 0, (i * .37 + .2) % 1, .012, 1, 0, s); }
  }
  /* ---------- Beine ---------- */
  const GELB = [232, 176, 38], KRALLE = [24, 24, 28];
  function beine(E) {
    let n = 0; const schlauch = (P, R, C, sch) => { const a = n; let ob = null; for (let i = 0; i < P.length; i++) { const t = v.e(v.p(P[min(P.length - 1, i + 1)], P[max(0, i - 1)], -1)); let A = v.e(v.x(t, abs(t[1]) > .85 ? [1, 0, 0] : [0, 1, 0])); if (ob) { A = v.e(v.p(ob, t, -v.k(ob, t))); } ob = A; const Bn = v.x(t, A); for (let k = 0; k < RING; k++) { const w = 2 * PI * k / RING, d = v.p(v.m(A, cos(w)), Bn, sin(w)); BV.set([...v.p(P[i], d, R[i]), ...d, C[0] / 255, C[1] / 255, C[2] / 255, sch ? .02 + .92 * sch * i / (P.length - 1) : 1, 0, 0, 0], n * 13); n++; } } if (!fertig) for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < RING; k++) { const x = a + i * RING + k, y = a + i * RING + (k + 1) % RING; BD.push(x, y, x + RING, y, y + RING, x + RING); } };
    for (const { ferse: a, fuss: b, F, knie } of E.bein) { const P = [], R = [], oben = v.p(a, v.p(knie, a, -1), .22); P.push(oben); R.push(.55); for (let i = 0; i <= 14; i++) { const t = i / 14; P.push(v.mi(a, b, t)); R.push(.50 + .10 * Math.exp(-t * t * 60) + .14 * Math.exp(-(1 - t) * (1 - t) * 60)); } schlauch(P, R, GELB, 1);
      const griff = F[4] || 0, vor = F[5] || 0, fd = q.a(0, 1, 0, F[3]), nk = q.a(0, 0, 1, -vor), fuss = (p, L0, w, hint, i) => { const m = 11, T = [], Q = [], ri = q.dreh(q.mal(q.mal(fd, nk), q.a(0, 1, 0, w)), [1, 0, 0]), un = q.dreh(q.mal(fd, nk), [0, -1, 0]); for (let k = 0; k <= m; k++) { const t = k / m, bo = abs(sin(t * PI * (hint ? 2 : 3))); let x = v.p(p, ri, L0 * t); if (!vor) { x[1] = mi(b[1], boden(x[0], x[2]) + (F[1] - boden(F[0], F[2])) + .42 + .10 * bo * (1 - t), auf(0, .28, t)); } if (griff > 0) { const g = griff * 1.9 * t, r = L0 / (griff * 1.9), y = v.p(v.p(p, ri, sin(g) * r), un, (1 - cos(g)) * r + (vor ? 0 : .3 * auf(0, .3, t))); x = v.mi(x, y, vor ? 1 : min(1, griff * 1.4)); } T.push(x); Q.push(mi(.42, .27, t) + .07 * bo); } schlauch(T, Q, GELB, .8); /* Kralle, stark gebogen */ const e = T[m], r2 = v.e(v.p(T[m], T[m - 1], -1)), l = hint ? 2.3 : [1.7, 1.75, 1.9][i], C = [], CR = []; let y = v.p(un, r2, -v.k(un, r2)); y = v.e(v.l(y) > .1 ? y : v.x(r2, q.dreh(fd, [0, 0, 1]))); for (let k = 0; k <= 7; k++) { const t = k / 7, g = 1.45 * t, p2 = v.p(v.p(v.p(e, r2, sin(g) / 1.45 * l), y, (1 - cos(g)) / 1.45 * l), y, -.26 * sin(t * PI)); C.push(p2); CR.push(mi(.235, .015, pow(t, .85))); } schlauch(C, CR, KRALLE, 0); };
      [[.42, 3.1], [0, 4.1], [-.46, 3.0]].forEach(([w, l], i) => fuss(b, l, w, false, i)); fuss(b, 2.1, PI, true, 0); }
    gl.bindVertexArray(vB); gl.bindBuffer(gl.ARRAY_BUFFER, bB); gl.bufferSubData(gl.ARRAY_BUFFER, 0, BV.subarray(0, n * 13)); if (!fertig) { gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bBD); gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER, 0, new Uint16Array(BD)); nB = BD.length; fertig = true; }
  }
  /* ---------- Zeichnen ---------- */
  const B = { art, nF: nF + NF, sonne: v.e([.35, .80, .62]), sf: [1.75, 1.66, 1.52], himmel: [.43, .46, .50], grund: [.15, .14, .11], hell: .92, dichte: 1, tS, uL: null, Dreiecke: 0, gelenke, FA };
  const Qf = new Float32Array(44), Tf = new Float32Array(44);
  B.zeichne = (h, kam, ziel = {}) => {
    const E = gelenke(h); schwingen(h, E); beine(E); gl.bindVertexArray(vS); gl.bindBuffer(gl.ARRAY_BUFFER, bS); gl.bufferSubData(gl.ARRAY_BUFFER, 0, FA); E.B.forEach((b, i) => { Qf.set(b.r, i * 4); Tf.set(b.t, i * 4); }); let tri = 0;
    const offen = auf(.05, .8, max(h.fl, h.fr)), mitte = L.pkt(E.K, [mi(-5, 0, offen), mi(17, 22, offen), 0]), WR = mi(27, 64, offen), uL = M.mal(M.flach(WR, 1, WR * 2 + 60), M.blick(v.p(mitte, B.sonne, WR + 30), mitte)); B.uL = uL; B.letzte = E;
    const nimm = n => { const { p, u } = progs[n]; gl.useProgram(p); if (u.uQ) { gl.uniform4fv(u.uQ, Qf); gl.uniform4fv(u.uT, Tf); } gl.uniformMatrix4fv(u.uV, false, kam.V); gl.uniformMatrix4fv(u.uL, false, uL); gl.uniform3fv(u.uAuge, kam.auge); gl.uniform3fv(u.uSonne, B.sonne); gl.uniform3fv(u.uSF, B.sf); gl.uniform3fv(u.uHimmel, B.himmel); gl.uniform3fv(u.uBoden, B.grund); gl.uniform1f(u.uAlles, B.hell); gl.uniform1f(u.uWasser, h.linie ?? -1e9); gl.uniform1i(u.uSch, 1); if (u.uTief) gl.uniform1f(u.uTief, 0); return u; };
    const netz = o => { gl.bindVertexArray(o.vao); gl.drawElements(gl.TRIANGLES, o.n, gl.UNSIGNED_SHORT, 0); tri += o.n / 3; }, baender = () => { gl.bindVertexArray(vS); gl.drawElementsInstanced(gl.TRIANGLES, g2.D.length, gl.UNSIGNED_SHORT, 0, NF); tri += NF * g2.D.length / 3; };
    const fest = u => { gl.uniform1f(u.uFest, 0); gl.uniform1f(u.uArt, 0); netz(HAUT); gl.uniform1f(u.uArt, 1); netz(FEST); gl.uniform1f(u.uFest, 2); netz({ vao: vB, n: nB }); };
    gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.CULL_FACE); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, null); gl.activeTexture(gl.TEXTURE0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fS); gl.viewport(0, 0, SG, SG); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2, 4); let u = nimm("haut"); gl.uniform1f(u.uTief, 1); fest(u); u = nimm("band"); gl.uniform1f(u.uTief, 1); baender(); gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.bindFramebuffer(gl.FRAMEBUFFER, ziel.fb || null); gl.viewport(ziel.x || 0, ziel.y || 0, ziel.w || gl.drawingBufferWidth, ziel.h || gl.drawingBufferHeight); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tS); gl.activeTexture(gl.TEXTURE0); if (ziel.vorher) ziel.vorher(uL, tS); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.CULL_FACE); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tS); gl.activeTexture(gl.TEXTURE0);
    u = nimm("haut"); fest(u); gl.uniform1f(u.uFest, 0); gl.uniform1f(u.uArt, 2); gl.uniform1f(u.uLid, h.lid); gl.uniform2f(u.uAR, art.auge.r, art.auge.pupille); const li = c => { c /= 255; return c * c * (c * .305306 + .682171) + c * .0125229; }; gl.uniform3fv(u.uIris, art.auge.iris.map(li)); for (const a of AUGEN) { gl.uniform3fv(u.uAM, a.m); gl.uniform3fv(u.uX, a.x); gl.uniform3fv(u.uY, a.y); gl.uniform3fv(u.uZ, a.z); netz(a.o); }
    gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.enable(gl.BLEND); if (ziel.klar) gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); else gl.blendFuncSeparate(gl.ONE, gl.ZERO, gl.ONE, gl.ONE);
    nimm("band"); baender(); u = nimm("klein"); const zahl = floor(nF * B.dichte); gl.uniform1f(u.uPlust, h.plust); gl.uniform1f(u.uAtem, h.atem); gl.uniform1f(u.uKehle, h.kehle); gl.uniform1f(u.uBreit, 1 / sqrt(B.dichte)); gl.uniform3fv(u.uWind, h.wind); gl.bindVertexArray(vK); gl.drawElementsInstanced(gl.TRIANGLES, g1.D.length, gl.UNSIGNED_SHORT, 0, zahl); tri += zahl * g1.D.length / 3;
    gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.disable(gl.BLEND); gl.bindVertexArray(null); B.Dreiecke = tri; return E;
  };
  return B;
}
return { bild, vorab, haltung, M, v, q, L, auf, mi, klemm, FEDERN };
})();

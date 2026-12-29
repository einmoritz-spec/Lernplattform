/* Vögel in 3D: jeder Vogel aus einzelnen Federn, live gerechnet mit WebGL 2, ohne Fremdbibliothek.
   Vogel3D.bild(gl, bin, federbild)  zeichnet eine Haltung aus jeder Richtung. Alles über die Art steht im Kopf der bin-Datei (B.art).
   Vogel3D.haltung()                 die Ruhehaltung, alle Gelenke als Zahlen.
   Vogel3D.leben(saat, {art})        bewegt den Vogel (in verhalten.js).
   Maße in cm des Zaunkönigs, Blick nach +x, oben +y, rechte Seite des Vogels +z. Die wahre Größe ergibt sich aus art.laenge_cm. */
globalThis.Vogel3D = (() => {
"use strict";
/* ---------- Rechnen ---------- */
const { sin, cos, min, max, abs, PI, sqrt, hypot, atan2, acos, floor, exp, pow } = Math;
const auf = (a, b, x) => { x = min(1, max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, mi = (a, b, t) => a + (b - a) * t, klemm = (x, a, b) => min(b, max(a, x));
const v = { p: (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s], m: (a, s) => [a[0] * s, a[1] * s, a[2] * s], k: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], x: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l: a => hypot(a[0], a[1], a[2]), e: a => { const l = hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, mi: (a, b, t) => [mi(a[0], b[0], t), mi(a[1], b[1], t), mi(a[2], b[2], t)] };
const q = { a: (x, y, z, w) => { const s = sin(w / 2); return [x * s, y * s, z * s, cos(w / 2)]; }, mal: (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]], inv: a => [-a[0], -a[1], -a[2], a[3]], dreh: (a, p) => { const t = v.m(v.x(a, p), 2); return v.p(v.p(p, t, a[3]), v.x(a, t)); },
  /* aus zwei Richtungen */ von: (a, b) => { const c = v.x(a, b), w = 1 + v.k(a, b), l = hypot(c[0], c[1], c[2], w) || 1; return [c[0] / l, c[1] / l, c[2] / l, w / l]; },
  /* aus drei Achsen (Spalten) */ achsen: (X, Y, Z) => { const m = X[0] + Y[1] + Z[2]; let r; if (m > 0) { const s = sqrt(m + 1) * 2; r = [(Y[2] - Z[1]) / s, (Z[0] - X[2]) / s, (X[1] - Y[0]) / s, s / 4]; } else if (X[0] > Y[1] && X[0] > Z[2]) { const s = sqrt(1 + X[0] - Y[1] - Z[2]) * 2; r = [s / 4, (Y[0] + X[1]) / s, (Z[0] + X[2]) / s, (Y[2] - Z[1]) / s]; } else if (Y[1] > Z[2]) { const s = sqrt(1 + Y[1] - X[0] - Z[2]) * 2; r = [(Y[0] + X[1]) / s, s / 4, (Z[1] + Y[2]) / s, (Z[0] - X[2]) / s]; } else { const s = sqrt(1 + Z[2] - X[0] - Y[1]) * 2; r = [(Z[0] + X[2]) / s, (Z[1] + Y[2]) / s, s / 4, (X[1] - Y[0]) / s]; } return r; },
  misch: (a, b, t) => { let d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3], s = d < 0 ? -1 : 1; d = abs(d); let x = 1 - t, y = t; if (d < .9995) { const w = acos(d), k = 1 / sin(w); x = sin((1 - t) * w) * k; y = sin(t * w) * k; } const r = [0, 1, 2, 3].map(i => a[i] * x + b[i] * y * s), l = hypot(...r); return r.map(i => i / l); } };
const M = { mal: (a, b) => { const r = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) r[i * 4 + j] = a[j] * b[i * 4] + a[4 + j] * b[i * 4 + 1] + a[8 + j] * b[i * 4 + 2] + a[12 + j] * b[i * 4 + 3]; return r; },
  aus: (r, t) => { const X = q.dreh(r, [1, 0, 0]), Y = q.dreh(r, [0, 1, 0]), Z = q.dreh(r, [0, 0, 1]); return new Float32Array([...X, 0, ...Y, 0, ...Z, 0, ...t, 1]); },
  blick: (o, z, u = [0, 1, 0]) => { const f = v.e(v.p(z, o, -1)), s = v.e(v.x(f, u)), w = v.x(s, f); return new Float32Array([s[0], w[0], -f[0], 0, s[1], w[1], -f[1], 0, s[2], w[2], -f[2], 0, -v.k(s, o), -v.k(w, o), v.k(f, o), 1]); },
  linse: (fov, a, n, f) => { const t = 1 / Math.tan(fov / 2); return new Float32Array([t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); },
  flach: (r, n, f) => new Float32Array([1 / r, 0, 0, 0, 0, 1 / r, 0, 0, 0, 0, -2 / (f - n), 0, 0, 0, -(f + n) / (f - n), 1]),
  punkt: (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]] };

/* ---------- Haltung: jedes Gelenk eine Zahl ---------- */
const haltung = () => ({
  x: 0, z: 0, y: 0,              // Standort, y = Höhe über dem Boden (Sprung, Flug)
  dreh: 0, nick: 0, roll: 0,     // Körper: Drehung um die Hochachse, Vorbeugen (+ hebt die Brust), Seitneigung
  duck: 0,                       // Körper senken (cm, + tiefer)
  kd: 0, kn: 0, kr: 0,           // Kopf gegenüber der Standrichtung: drehen, heben, schräg legen
  hals: 0, halsv: 0,             // Hals strecken, Kopf vorschieben (cm)
  schwanz: 0, schwanzs: 0, faecher: .10, // Schwanz: 0 wie im Foto gestelzt, + höher; seitlich; gefächert 0 bis 1
  fl: 0, fr: 0,                  // Flügel links und rechts: 0 angelegt, 1 offen
  sl: 0, sr: 0,                  // Schlagwinkel, 0 waagerecht, + nach oben
  hang: 0,                       // angelegte Flügel hängen lassen
  vl: 0, vr: 0,                  // Verwindung
  schnabel: 0, kehle: 0, lid: 0, // Schnabel offen (Bogenmaß), Kehle gebläht, Lid geschlossen 0 bis 1
  plust: 0, atem: 0,             // Gefieder aufstellen, Atmung
  zittern: 0,                    // Beben beim Singen
  fuss: null,                    // zwei Fußpunkte [x, y, z, Richtung, eingerollt], sonst unter dem Körper
  schwirr: 0,                    // 0 bis 1: Flügel als Bewegungsunschärfe zeichnen
  flug: 0                        // 0 bis 1: Körper waagerecht wie im Flug, Flügel bleiben scharf
});

/* ---------- Schattierer ---------- */
const FARBE = `vec3 lin(vec3 c){return c*c*(c*.305306+.682171)+c*.0125229;}`;
const KNOCHEN = `
uniform mat4 uK;uniform vec4 uQ[5],uP[5],uE[5];
vec3 dr(vec4 q,vec3 p){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
void gelenk(int b,float w,inout vec3 p,inout vec3 n,inout vec3 d){ if(b>0&&w>0.){vec4 a=normalize(mix(vec4(0,0,0,1),uQ[b],w));p=dr(a,p-uP[b].xyz)+uP[b].xyz+uE[b].xyz*w;n=dr(a,n);d=dr(a,d);} p=(uK*vec4(p,1.)).xyz;n=mat3(uK)*n;d=mat3(uK)*d; }`;
/* Licht: warme Sonne mit Schatten, kühler Himmel, Widerschein vom Boden. Haariges Material streut weich. */
const LICHT = `
uniform vec3 uSonne,uSF,uHimmel,uBoden,uAuge;uniform highp sampler2DShadow uSch;uniform float uAlles;
float schat(vec3 s,float w){float r=0.;float a=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*6.283;mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a));for(int i=0;i<6;i++){float f=float(i),k=sqrt((f+.5)/6.);r+=texture(uSch,vec3(s.xy+m*vec2(cos(f*2.4),sin(f*2.4))*k*w,s.z));}return r/6.;}
vec3 fuell(vec3 N,vec3 V){return vec3(.36,.34,.30)*(.3+.7*max(0.,dot(N,V)));}
vec3 ton(vec3 c){c=max(vec3(0),c*uAlles);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.76);float m=max(c.r,max(c.g,c.b));c*=(1.-exp(-m*1.15))/max(m,1e-4);c=pow(clamp(c,0.,1.),vec3(1./2.2));return mix(c,c*c*(3.-2.*c),.72);}`;
const V_FEDER = `#version 300 es
precision highp float;layout(location=0)in vec2 a;layout(location=1)in vec4 iP;layout(location=2)in vec4 iN;layout(location=3)in vec4 iD;layout(location=4)in vec4 iC;layout(location=5)in vec4 iW;layout(location=6)in vec4 iX;layout(location=7)in vec4 iM;layout(location=8)in vec4 iZ;uniform float uMass;
${KNOCHEN}${FARBE}
uniform mat4 uV,uL;uniform vec3 uAuge;uniform float uPlust,uKehle,uKinn,uAtem,uZeit,uZitt,uBreit;uniform vec3 uWind;
out vec2 u;out vec3 vN,vG,vD,vP,vC,vS;out vec4 vM;flat out vec4 vF;flat out float vI;
void main(){
  vF=vec4(lin(iM.rgb),iM.a*255./60.);vI=iZ.x;
  vec3 p=iP.xyz*uMass,n=normalize(iN.xyz),d=normalize(iD.xyz);float L=iP.w*uMass,fall=iN.w,z=iD.w;int b=int(iW.x*255.+.5);float w=iW.y;
  float f=a.y;vec3 q=cross(n,d);
  float fl=uPlust*(.5+.5*iW.w);
  /* anliegend mit leichtem Schwung, aufgeplustert steht die Feder ab */
  float heb=.05+.05*iW.w+.62*fl;vec3 g=p+n*(.012+.10*fl*L);
  float breite=(L*(.27+.05*z)+.022*smoothstep(.40,.12,L))*uBreit;
  vec3 r=g+d*L*f*(1.-.12*fl)+n*(L*heb*f-fall*L*f*f*.92-.05*L*f*f)+q*(a.x*breite+z*.06*L*f*f)-n*a.x*a.x*.07*L*(1.-fl);
  r+=n*iX.z*uKehle*.34;r+=vec3(-.05,-.17,0.)*iX.w*uKinn;r+=n*uAtem*.030*smoothstep(4.6,3.2,p.y);
  r+=(n*.5+q*sin(p.x*5.+uZeit*70.))*uZitt*.018*f;r+=uWind*L*f*f*(.5+.5*z);
  vec3 t=normalize(d+n*(heb-fall*1.8*f));vec3 nn=normalize(n-d*(heb-fall*1.6*f)*.85+q*a.x*.26);
  vec3 t2=t,n2=nn,n3=n,r2=g;gelenk(b,w,r,nn,t);gelenk(b,w,r2,n3,t2);
  vG=n3;vN=nn;vD=t;vP=r;u=vec2(a.x,a.y);vC=lin(iC.rgb)*vec3(1.,.995,.88);vM=vec4(iC.a,iX.x+f*L*3.6,iX.y,iW.w);
  vec4 s=uL*vec4(r+n3*.05,1.);vS=s.xyz*.5+.5;vS.z-=.0016;vD=t;vC*=mix(.34,1.,iW.z);
  float hin=dot(n3,normalize(uAuge-r2));gl_Position=hin<-.38?vec4(2,2,2,1):uV*vec4(r,1.);
}`;
const F_FEDER = `#version 300 es
precision highp float;in vec2 u;in vec3 vN,vG,vD,vP,vC,vS;in vec4 vM;flat in vec4 vF;flat in float vI;out vec4 o;uniform sampler2D uF;uniform float uDeck;uniform vec3 uSchil[2];${LICHT}
void main(){
  float k=floor(vM.w*3.999);vec2 t=vec2((k+.5+u.x*.485)*.25,u.y*.745+.002);vec4 f=texture(uF,t);
  float w=fwidth(u.y),a=f.g*(1.+uDeck);a=clamp((a-.42)/max(fwidth(a),.05)+.5,0.,1.);a=max(a,smoothstep(.10,.3,w)*step(abs(u.x),.8)*step(u.y,.86));if(a<.06)discard;
  /* Bänder quer über die Feder, leicht gebogen */
  float bd=smoothstep(.0,.8,sin((vM.y+.10*u.x*u.x)*6.283));
  float mu=bd*.86,ax=abs(u.x);if(vF.a>.5){if(vF.a<1.5)mu=smoothstep(.52,.24,ax+.10*sin(u.y*9.+vM.w*9.))*smoothstep(.25,.5,u.y);else if(vF.a<2.5)mu=smoothstep(1.,.72,length(vec2(ax/mix(.62,.30,smoothstep(.86,.62,u.y)),(u.y-.78)/.17)));else mu=smoothstep(.70,.86,u.y+.22*ax*ax);}
  vec3 c=mix(vC,vF.rgb,mu*vM.x);c*=mix(1.04,.98,u.y);c=mix(c,vec3(.80,.74,.64),smoothstep(.80,.88,u.y)*vM.z*step(.45,vM.w));
  float ast=mix(.42,1.62,f.r);c*=ast*mix(.72,1.04,smoothstep(.10,.62,u.y));
  vec3 V=normalize(uAuge-vP),N=normalize(mix(normalize(vN),normalize(vG),.55)),T=normalize(vD+cross(vG,vD)*u.x*.55);
  float nl=dot(N,uSonne),th=dot(T,uSonne),haar=sqrt(max(0.,1.-th*th));float s=mix(schat(vS,.0075),1.,.12);
  float di=mix(clamp((nl+.30)/1.30,0.,1.),clamp(nl*1.2+.2,0.,1.)*haar,.45);
  float rand=pow(1.-abs(dot(normalize(vG),V)),3.);
  vec3 li=uSF*di*s+mix(uBoden,uHimmel,N.y*.5+.5)+fuell(N,V);li+=uSF*rand*.30*max(0.,dot(-V,uSonne)*.6+.5)*s+uHimmel*rand*.35;
  c+=vec3(.0085,.0095,.0115)*ast*ast*(1.-smoothstep(.0,.05,dot(c,vec3(.33))));
  vec3 H=normalize(uSonne+V);float tv=dot(T,H),sp=pow(sqrt(max(0.,1.-tv*tv)),42.)*max(0.,nl+.1);if(vI>.01){float nv=dot(normalize(vG),V),nh=max(0.,dot(normalize(mix(N,normalize(vG),.3)),H));vec3 sc=mix(uSchil[0],uSchil[1],smoothstep(.25,.95,nv+.18*sin(vM.w*40.)));c+=sc*vI*(.12+.9*pow(nh,20.))*(.35+.65*s)*ast*.55;sp*=1.+3.*vI;}
  o=vec4(ton(c*li+uSF*sp*s*.030*f.r+uHimmel*rand*.012),a);
}`;
/* Große Federn (Schwingen, Decken, Schwanz): liegen in einer Fläche, die sich um den Körper legt */
const V_FAHNE = `#version 300 es
precision highp float;layout(location=0)in vec2 a;layout(location=1)in vec4 iA;layout(location=2)in vec4 iB;layout(location=3)in vec4 iC;layout(location=4)in vec4 iM;layout(location=5)in vec4 iS;layout(location=6)in vec4 iO;layout(location=7)in vec4 iT;layout(location=8)in vec4 iU;layout(location=9)in vec4 iW;
uniform mat4 uG[3],uV,uL,uK;uniform vec4 uR[3],uKoe[12];uniform float uPlust;uniform vec3 uAuge;flat out vec4 vSa,vAu,vSp,vBa;flat out float vBand,vSeite,vQuer,vSch;out vec2 u;out vec3 vN,vD,vP,vC,vS;out vec4 vM;out float vL,vB,vQx;${FARBE}
/* uR: Krümmung quer, Mitte quer, Krümmung längs, Seite */
vec3 huelle(int g,vec3 p){float k=uR[g].x,y=p.y-uR[g].y,h=p.z-uR[g].z*p.x*p.x;if(g<2){float zu=clamp((k-.10)/.372,0.,1.),xe=max(0.,p.x-3.4);y-=zu*xe*(.34+.05*xe);k*=mix(1.,.45,zu*smoothstep(3.4,5.5,p.x));h-=zu*(.40*smoothstep(1.0,-.25,p.x)+.22*smoothstep(.22,-.42,p.y)*smoothstep(2.9,1.3,p.x));}if(k>.01){float r=1./k,w=y*k;return vec3(p.x,sin(w)*(r+h)+uR[g].y,cos(w)*(r+h)-r);}return vec3(p.x,p.y,h);}
/* Abstand zum Rumpf: fünf weich verschmolzene Ellipsoide wie in form.js. Hält die Flügel in jeder Bewegung außerhalb des Körpers */
float koe(vec3 p){float d=9.;for(int i=0;i<6;i++){vec4 A=uKoe[i*2],B=uKoe[i*2+1];vec3 q=p-vec3(A.xy,0.);float c=cos(A.w),s=sin(A.w);q=vec3(q.x*c+q.y*s,-q.x*s+q.y*c,q.z);vec3 a=q/B.xyz,b=a/B.xyz;float k=length(a),e=k*(k-1.)/max(length(b),1e-4),h=max(A.z-abs(d-e),0.)/A.z;d=min(d,e)-h*h*A.z*.25;}return d;}
void main(){
  vSa=vec4(lin(iS.rgb),iS.a);vAu=vec4(lin(iO.rgb),iO.a);vSp=vec4(lin(iT.rgb),iT.a);vBa=vec4(lin(iU.rgb),iU.a);vBand=iW.a>.998?1.:0.;vQuer=iW.a>.99&&iW.a<.998?1.:0.;vSch=iW.a<.99?iW.a*1.02:0.;vSeite=iB.w>1.5?sign(iA.y):1.;
  /* iA: Ansatz x,y, Winkel, Höhe · iB: Länge, Breite, Biegung, Gruppe · iM: Muster, Zufall, Bänder, Spitze */
  int g=int(iB.w+.5);float L=iB.x,f=a.y,wi=iA.z+iB.z*(f-.35);vec2 d=vec2(cos(wi),sin(wi)),q=vec2(-d.y,d.x);
  /* Umriss: schmal am Kiel, rund an der Spitze, außen schmale Fahne */
  float um=(iM.x>5.5&&iM.x<6.5?smoothstep(-.3,.75,f):smoothstep(-.10,.24,f)*.86+.14)*sqrt(max(0.,1.-pow(max(0.,(f-iM.w)/(1.-iM.w)),2.2)));float sei=a.x>0.?iB.y*.62:iB.y*1.0;if(iM.x>5.5&&iM.x<6.5)sei=iB.y*.82;
  float bi=iB.z*.5;vec2 m=iA.xy+vec2(cos(iA.z),sin(iA.z))*L*f+vec2(-sin(iA.z),cos(iA.z))*L*bi*(f*f-.2*f);
  vec2 pp=m+q*a.x*sei*um;float h=iA.w+a.x*.030*(iB.y/.3)-.020*a.x*a.x-.05*f*f*step(iM.x,3.5);
  vec3 p=huelle(g,vec3(pp,h)),px=huelle(g,vec3(pp+d*.02,h)),py=huelle(g,vec3(pp+q*.02,h+.02*.10));
  vQx=pp.x;mat3 R=mat3(uG[g]);vec3 P=(uG[g]*vec4(p,1.)).xyz;
  if(g<2){vec3 b=transpose(mat3(uK))*(P-uK[3].xyz);float zu=clamp((uR[g].x-.10)/.372,0.,1.),e=koe(b),ziel=.085+.62*max(0.,h)+.74*uPlust,dl=ziel-e;dl=dl>0.?dl:zu*max(dl,-.6)*smoothstep(1.,.45,e)*smoothstep(-.2,.6,b.x+1.6);
    if(iM.x>6.5&&h<0.)dl=0.;if(abs(dl)>1e-4){vec2 k=vec2(1,-1);const float E=.02;vec3 n=normalize(k.xyy*koe(b+k.xyy*E)+k.yyx*koe(b+k.yyx*E)+k.yxy*koe(b+k.yxy*E)+k.xxx*koe(b+k.xxx*E));P+=mat3(uK)*n*min(dl,1.4);}
    /* angelegt bleibt jeder Flügel auf seiner Seite, die Spitzen liegen nebeneinander über dem Schwanz */vec3 c=transpose(mat3(uK))*(P-uK[3].xyz);float se=uR[g].w,m=.16+.5*max(0.,h),t=c.z*se-m,w=.5*(t+sqrt(t*t+.05))+m;P+=mat3(uK)*vec3(0.,0.,(w-c.z*se)*se*zu*smoothstep(-.6,-1.8,c.x));}
  vec3 X=R*(px-p),Y=R*(py-p),N=normalize(cross(X,Y))*uR[g].w;
  vP=P;vN=N;vD=normalize(X);u=a;vC=lin(iW.rgb)*vec3(.99,1.,.94);vM=iM;vL=L;vB=iC.a;vec4 s=uL*vec4(P+N*.03,1.);vS=s.xyz*.5+.5;vS.z-=.0016;gl_Position=uV*vec4(P,1.);if(g<2&&iM.x>6.5&&h<0.&&uR[g].x>.40)gl_Position=vec4(2,2,2,1);/* Unterflügeldecken nur am offenen Flügel */
}`;
const F_FAHNE = `#version 300 es
precision highp float;in vec2 u;in vec3 vN,vD,vP,vC,vS;in vec4 vM;in float vL,vB,vQx;flat in vec4 vSa,vAu,vSp,vBa;flat in float vBand,vSeite,vQuer,vSch;uniform vec3 uSchil[4];out vec4 o;uniform sampler2D uF;uniform float uUn;${LICHT}
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){
  float m=vM.x,y=u.y,cm=y*vL,wx=fwidth(u.x);vec2 t=vec2(.5+u.x*.49,.756+fract(cm*.62+vM.y)*.24);
  vec2 dx=dFdx(vec2(u.x*.49,cm*.62*.24)),dy=dFdy(vec2(u.x*.49,cm*.62*.24));float ast=textureGrad(uF,t,dx,dy).r;
  bool vorn=gl_FrontFacing==(dot(vN,vec3(0,0,0))>=0.);vec3 V=normalize(uAuge-vP),N=normalize(vN);float oben=dot(N,V);bool un=oben<0.;if(un)N=-N;
  float r=hs(vec2(floor(u.x*22.),vM.y*91.));vec4 fl=vec4(0);if(m>6.5){fl=texture(uF,vec2((floor(vM.y*3.99)+.5+u.x*.485)*.25,u.y*.745+.002));ast=fl.r;}/* ausgefranster Rand */
  float sp=smoothstep(1.,1.-.035-wx*.5,abs(u.x))*smoothstep(1.,.975-.02*r,y);if(m>6.5)sp=min(sp,smoothstep(.10,.55,fl.g*1.35));if(m>3.5&&m<5.5)sp*=smoothstep(1.02,.90-.14*r,y+.10*u.x*u.x);
  if(sp<.05)discard;
  vec3 dk=vec3(.026,.018,.014),c=vC;float wo=y+(.10/vL)*abs(u.x)*1.2+.012*sin(u.x*7.+vM.y*20.);float n=vM.z,s=wo*n+.12*sin(vM.y*6.283),b;
  float e=max(fwidth(s),.12);float w=abs(fract(s)-.5)*2.;
  float ux=u.x*vSeite;if(vBand<.5){/* schlicht: Grundfarbe, Feld am Grund, Außenfahne, Saum, Spitze */
    b=.7;c=vC;c=mix(c,vBa.rgb,step(.004,vBa.a)*smoothstep(vBa.a+.03,vBa.a-.03,y+.05*abs(u.x)));float in_=smoothstep(-.05,-.5,ux)*step(m,3.5);c*=mix(1.,.80,in_);
    c=mix(c,vAu.rgb,vAu.a*smoothstep(.02,.14+wx,ux)*smoothstep(1.,.9,y));float br=vSa.a*.5,kr=max(abs(u.x),smoothstep(.80,1.,y)*.9+.12*abs(u.x));c=mix(c,vSa.rgb,step(.004,vSa.a)*smoothstep(1.-br-wx-.06,1.-br*.6,kr)*(m<3.5?smoothstep(-.2,.3,ux)*.9+.1:1.));
    if(vQuer>.5){float t=fract(vQx*7.);c=mix(mix(vC,vAu.rgb,smoothstep(.30,.42,t)),vSa.rgb,smoothstep(.68,.78,t)*smoothstep(1.,.94,t));c=mix(c,vC*.5,smoothstep(-.1,-.5,ux));}
    float de=step(3.5,m)*(1.-step(5.5,m)),fa=(hs(vec2(floor(u.x*34.),vM.y*57.))-.5)*.13*de+(fract(vM.y*7.31)-.5)*.05*de;c=mix(c,vSp.rgb,step(.004,vSp.a)*smoothstep(1.-vSp.a-.05-.06*de,1.-vSp.a+.03+.05*de,y+mix(.05*u.x*u.x,.13*abs(u.x),de)+fa));
  }else if(m<1.5){/* Handschwingen: Außenfahne schwarz-weiß gewürfelt, innen dunkel */
    float au=smoothstep(.0,.12,u.x);b=smoothstep(.50-e,.50+e,w);vec3 hell=mix(vC*1.25,vec3(.37,.295,.205),smoothstep(.40,.78,u.x)*smoothstep(.12,.4,y)*step(.5,vB));vec3 innen=mix(dk*1.9,vec3(.085,.055,.038),b*.7);c=mix(innen,mix(dk*1.2,hell,b),au);c=mix(c,dk*1.5,smoothstep(.86,.98,y));
  }else if(m<2.5){/* Armschwingen: rotbraun mit schwarzen Bändern */
    b=smoothstep(.40-e,.40+e,w);float au=smoothstep(-.35,.1,u.x);c=mix(mix(dk*2.4,vC*.7,.35+.3*b),mix(mix(dk*1.8,vC,.18),vC*1.08,b),au);
  }else if(m<3.5){/* Schirmfedern: beide Fahnen gebändert */
    b=smoothstep(.36-e,.36+e,w);c=mix(mix(dk*1.9,vC,.30),vC*1.04,b);
  }else if(m<5.5||m>6.5){/* Decken */
    b=smoothstep(.34-e,.34+e,w);c=mix(mix(vC,dk*1.7,vB),vC,b);c=mix(c,vec3(.70,.63,.54),step(4.5,m)*step(m,5.5)*smoothstep(.86,.90,y)*smoothstep(.45,.25,abs(u.x-.05)));
  }else{/* Schwanz: rotbraun, neun schmale dunkle Wellen */
    b=smoothstep(.40-e,.40+e,w);c=mix(dk*1.3,vC*1.08,b);c=mix(c,vec3(.52,.42,.31),vB*smoothstep(.45,.75,u.x)*b);
  }
  float ra=smoothstep(.055+wx,.02,abs(u.x))*smoothstep(1.,.7,y);if(m<3.5||(m>5.5&&m<6.5))c=mix(c,vBand<.5?c*.45:dk*2.2,ra*.55);
  if(un&&vBand<.5){float g=dot(c,vec3(.3,.5,.2));c=mix(mix(vec3(g),c,.75),vec3(.24,.23,.215),.38*smoothstep(.015,.14,g));}else if(un){float g=dot(c,vec3(.4,.4,.2));c=mix(mix(vec3(g),vC,.5),vec3(.30,.225,.16),.45)*mix(.7,1.15,b);if(m<2.5)c=mix(c,vec3(.27,.225,.19),.35);}
  c*=mix(.55,1.45,ast)*mix(.62,1.,smoothstep(.0,.30,y));/* innen unter der Nachbarfeder dunkler */if(!un)c*=mix(.62,1.,smoothstep(-1.,-.35,u.x));
  c+=vec3(.0085,.0095,.0115)*ast*ast*(1.-smoothstep(.0,.05,dot(c,vec3(.33))));
  vec3 T=normalize(vD+cross(N,vD)*u.x*.6);float nl=dot(N,uSonne),s2=schat(vS,.0028),di=clamp((nl+.18)/1.18,0.,1.);
  float durch=max(0.,-nl)*.35;vec3 li=uSF*(di*s2+durch*s2)+mix(uBoden,uHimmel,N.y*.5+.5)+fuell(N,V);float ro=pow(1.-abs(oben),4.);
  vec3 H=normalize(uSonne+V);float tv=dot(T,H),g=pow(sqrt(max(0.,1.-tv*tv)),60.)*max(0.,nl);if(vSch>.01&&uUn<.5){int si=vM.x>5.5&&vM.x<6.5?2:0;float nv=abs(dot(N,V));vec3 sc=mix(uSchil[si],uSchil[si+1],smoothstep(.25,.95,nv+.12*sin(vM.y*30.)));c+=sc*vSch*(.12+.9*pow(max(0.,dot(normalize(N+T*(.5*vM.y-.25+.12*u.x)),H)),22.)*ast)*(.35+.65*s2)*.5;g*=1.+1.5*vSch;}
  float a=clamp((sp-.5)/max(fwidth(sp),.02)+.5,0.,1.);vec3 aus=ton(c*li+uSF*g*s2*.030*ast*(.4+1.2*vM.y)+uHimmel*ro*.03);o=uUn>0.?vec4(aus*sp*uUn,sp*uUn):vec4(aus,a);
}`;
/* Haut unter den Federn, Schnabel, Beine, Auge */
const V_HAUT = `#version 300 es
precision highp float;layout(location=0)in vec4 iP;layout(location=1)in vec4 iN;layout(location=2)in vec4 iC;layout(location=3)in float iB;${KNOCHEN}${FARBE}
uniform mat4 uV,uL;uniform float uFest,uTief,uMass;out vec3 vN,vP,vC,vS,vO;out float vA;
void main(){vec3 p=iP.xyz*(uFest<.5?uMass:1.),n=normalize(iN.xyz),d=n;vO=p;if(uFest<.5)gelenk(int(iB+.5),iN.w,p,n,d);else if(uFest<1.5)gelenk(int(iB+.5),1.,p,n,d);vP=p;vN=n;vC=lin(iC.rgb)*vec3(1.,1.,.90);vA=iC.a;vec4 s=uL*vec4(p+n*.03,1.);vS=s.xyz*.5+.5;vS.z-=.0016;gl_Position=(uTief>.5?uL:uV)*vec4(p,1.);}`;
const F_HAUT = `#version 300 es
precision highp float;in vec3 vN,vP,vC,vS,vO;in float vA;out vec4 o;uniform float uArt;uniform vec4 uLid;uniform vec3 uKopfX,uKopfY,uKopfZ,uAugeM,uIris,uRing,uUm;${LICHT}
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){
  vec3 N=normalize(vN),V=normalize(uAuge-vP);if(dot(N,V)<0.&&uArt<1.5)N=-N;float s=schat(vS,.003);vec3 c=vC,H=normalize(uSonne+V);float sp=0.,gl=0.;
  if(uArt<.5){/* blitzt nur zwischen gespreizten Federn durch und soll dort nicht auffallen */c*=mix(.74,1.02,vA);s=mix(s,1.,.88);}
  else if(uArt<1.5){/* Horn: Schnabel und Beine, vA kodiert die Länge für Schuppen */
    if(vA>.02&&vA<.98){float y=vA*19.;float r=abs(fract(y)-.5)*2.;c*=mix(.74,1.05,smoothstep(.0,.22,r));N=normalize(N+vec3(0,1,0)*(fract(y)-.5)*.35);}
    sp=pow(max(0.,dot(N,H)),vA<=.02?38.:20.)*(vA<=.02?mix(.10,.42,smoothstep(.0,.16,dot(c,vec3(.33)))):.13);gl=.10;
  }else{/* Auge: fast schwarz, spiegelt Himmel und Boden */
    vec3 oo=vO-uAugeM,l=vec3(dot(oo,uKopfX),dot(oo,uKopfY),dot(oo,uKopfZ));float ir=length(l.xy);c=mix(vec3(.004,.003,.003),uIris,smoothstep(.40,.47,ir)*smoothstep(.66,.55,ir));
    vec3 R=reflect(-V,N);float fr=.045+.75*pow(1.-max(0.,dot(N,V)),5.);vec3 um=mix(uBoden*.35,uHimmel*1.5,smoothstep(-.35,.6,R.y));um+=vec3(1.,.97,.92)*6.*smoothstep(.90,.955,dot(R,normalize(uSonne+vec3(0,.25,0))));
    vec3 e=c*(uHimmel+uSF*.4)+um*fr*.8+vec3(1.,.98,.95)*.85*smoothstep(.945,.985,dot(R,normalize(uSonne+vec3(0,.25,0))));vec3 hell=uSF*(max(0.,dot(N,uSonne))*.8+.1)*s+mix(uBoden,uHimmel,N.y*.5+.5)+fuell(N,V);
    /* Lidspalte: leicht mandelförmig, schmaler dunkler Lidrand, außen helle Haut. Zum Schließen steigt das untere Lid */
    float sp1=pow(abs(l.x)/.665,1.75)+pow(abs(l.y+.02)/.58,2.1),kl=fwidth(sp1)+.02,ls=mix(-.75,.20,uLid.x)+.35*l.x*l.x*(1.-1.6*uLid.x),lo=mix(.80,.20,uLid.x)+.35*l.x*l.x*(1.-1.6*uLid.x);
    e*=mix(.35,1.,smoothstep(1.,.62,sp1+.25*l.y));
    vec3 haut=mix(uRing,uUm*(.8+.35*h1(floor(vec2(atan(l.y,l.x)*9.,length(l.xy)*22.)))),smoothstep(1.16,1.5,sp1+.05*h1(floor(vec2(atan(l.y,l.x)*11.,3.)))))*hell;
    vec3 lc=uUm*.6*(.97+.03*sin(l.y*50.))*mix(.22,1.,smoothstep(.0,.07,min(abs(l.y-ls),abs(l.y-lo))))*hell;
    e=mix(e,lc,max(smoothstep(ls+.02,ls-.02,l.y),smoothstep(lo-.02,lo+.02,l.y))*step(.02,uLid.x));o=vec4(ton(mix(e,haut,smoothstep(1.-kl,1.+kl,sp1))),1.);return;}
  float nl=clamp((dot(N,uSonne)+.12)/1.12,0.,1.);vec3 li=uSF*nl*s+mix(uBoden,uHimmel,N.y*.5+.5)+fuell(N,V);float fr=pow(1.-max(0.,dot(N,V)),4.);
  o=vec4(ton(c*li+uSF*sp*s+uHimmel*fr*gl),1.);
}`;
const F_TIEF = `#version 300 es
precision highp float;out vec4 o;void main(){o=vec4(1);}`;
const V_FTIEF = V_FAHNE.replace("gl_Position=uV*vec4(P,1.);", "gl_Position=uL*vec4(P,1.);");

/* ---------- Flügel und Schwanz: Federliste ---------- */
/* Flügelebene: x nach hinten, y nach außen. offen/zu: Gelenkwinkel, gemessen von +x nach +y */
const OBERARM = 1.05, UNTERARM = 1.30, HAND = 1.25;
function fluegelfedern(W) {
  const br = W.breit ?? 1; // Breite des Armflügels, bei Schwalben schmal
  const F = []; const rz = (() => { let s = 99; return () => (s = s * 16807 % 2147483647) / 2147483647; })();
  /* Handschwingen 1 (innen) bis 10 (außen, kurz) */
  const lp = [2.95, 3.05, 3.16, 3.28, 3.40, 3.46, 3.44, 3.28, 2.86, 1.75];
  for (let i = 0; i < 10; i++) { const t = i / 9; F.push({ k: "hand", t: .12 + t * .86, g: 'hand', i, L: lp[i] * mi(br, 1, min(1, t * 1.8)) * W.l * (1 + W.spitz * (t < .75 ? t - .35 : .4 - (t - .75) * .8)), B: mi(.42, .33, t), zu: .02 - t * .115, of: mi(.25, 1.62, pow(t, .92)), h: .02 - t * .012, bo: -.16, bz: -.10, m: 1, c: [116, 82, 58], n: mi(10.5, 12.5, t), sp: .80, dk: i > 2 ? 1 : 0, y: i }); }
  /* Armschwingen 1 (außen) bis 6, dann drei Schirmfedern */
  for (let i = 0; i < 6; i++) { const t = i / 5; F.push({ k: "arm", t: .96 - t * .66, g: 'arm', i, L: mi(2.92, 2.62, t) * br, B: .46, zu: .05 - t * .06, of: mi(.18, -.06, t), h: .035 + t * .020, bo: -.10, bz: -.08, m: 2, c: [108, 78, 57], n: 14, sp: .78 }); }
  for (let i = 0; i < 3; i++) F.push({ k: "arm", t: .24 - i * .11, g: 'schirm', i, L: [2.42, 2.05, 1.62][i] * br, B: .46, zu: -.02 - i * .05, of: -.12 - i * .1, h: .075 + i * .020, bo: -.05, bz: -.05, m: 3, c: [106, 78, 58], n: 13 - i * 1.6, sp: .72 });
  /* Handdecken und Daumenfittich */
  for (let i = 0; i < 8; i++) { const t = i / 7; F.push({ k: "hand", t: .06 + t * .80, g: 'handdecken', i, L: mi(1.10, .84, t), B: .25, zu: .06 - t * .05, of: mi(.35, 1.5, t), h: .058 - t * .006, bo: -.1, bz: -.06, m: 4, c: [96, 74, 57], n: 4.2, sp: .7, dk: .8 }); }
  for (let i = 0; i < 3; i++) F.push({ k: "hand", t: .02 + i * .05, g: 'daumen', i, L: [.72, .92, 1.10][i], B: .20, zu: .13 + i * .03, of: .95 + i * .15, h: .085 - i * .006, bo: 0, bz: -.03, m: 1, c: [150, 118, 84], n: 3.4, sp: .74 });
  /* Große, mittlere und kleine Decken in Reihen, wie Dachziegel */
  for (let i = 0; i < 10; i++) { const t = i / 9; F.push({ k: "arm", t: 1.0 - t * .98, g: 'grosse', i, L: mi(1.18, 1.02, t), B: .34, zu: .09 - t * .12, of: mi(.22, -.1, t), h: .098 + t * .012, bo: 0, bz: -.03, m: 4, c: [110, 79, 58], n: 5, sp: .55, dk: .8 }); }
  for (let i = 0; i < 9; i++) { const t = i / 8; F.push({ k: "arm", t: 1.05 - t * 1.05, vor: .20, g: 'mittlere', i, L: .84, B: .30, zu: .10 - t * .14, of: mi(.25, -.1, t), h: .128, bo: 0, bz: 0, m: i > 0 && i < 6 && i % 2 ? 5 : 4, c: [108, 79, 59], n: 3.6, sp: .5, dk: .68 }); }
  for (let r = 0; r < 5; r++) for (let i = 0; i < 9; i++) { const t = (i + (r % 2) * .5) / 8.5; F.push({ k: "arm", t: 1.10 - t * 1.22, vor: .36 + r * .155, g: 'kleine', i: r, L: .62 - r * .035, B: .26, zu: .12 - t * .2 + (rz() - .5) * .14, of: mi(.3, -.1, t) + (rz() - .5) * .14, h: .146 + r * .004, bo: 0, bz: 0, m: 7, c: [106 - r, 76, 55], n: 2.8, sp: .42, dk: .5 }); }
  /* Unterflügeldecken */
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const t = i / 8; F.push({ k: "arm", t: 1.05 - t * 1.0, vor: .10 + r * .2, g: 'unter', i: r, L: .85 - r * .12, B: .30, zu: .1 - t * .1, of: mi(.3, -.1, t), un: 1, h: -.035 - r * .012, bo: 0, bz: 0, m: 7, c: [142, 122, 101], n: 1.5, sp: .5, dk: .2 }); }
  return F;
}
function schwanzfedern(S) { const SF = []; for (let i = 0; i < 12; i++) { const s = i % 2 ? 1 : -1, k = floor(i / 2); SF.push({ s, k, L: 3.05 * S.l - [0, .02, .06, .14, .28, .50][k] * (S.kerbe > 0 ? 0 : 1) + S.kerbe * pow(k / 5, 1.4) - S.stufe * pow(k / 5, 1.3) + (k === 5 ? S.spiess : 0), spiess: k === 5 ? S.spiess : 0, h: -k * .034 - (s > 0 ? .008 : 0) }); } return SF; }
/* Aussehen jeder großen Feder aus dem Datenblatt: [Saum rgb, Breite, Außenfahne rgb, Stärke, Spitze rgb, Länge, Feld am Grund rgb, Länge, Farbe rgb, gebändert] in 0 bis 255 */
function stil(A) {
  const z = (e, i, n) => { if (e.nach) e = { ...e, ...(e.nach(i, n) || {}) }; const f = (c, a) => c ? [...c, max(1, min(255, a * 255))] : [0, 0, 0, 0]; return [...f(e.saum, e.saumbreit ?? .25), ...f(e.aussen, e.aussenstark ?? 1), ...f(e.spitze, e.spitzelang ?? .14), ...f(e.basis, e.basislang ?? .4), ...e.c, e.band ? 255 : e.quer ? 254 : max(0, min(250, (e.schiller || 0) * 250))].map(x => floor(x + .5)); };
  const N = { hand: 10, arm: 6, schirm: 3, handdecken: 8, daumen: 3, grosse: 10, mittlere: 9, kleine: 5, unter: 3 }, S = A.schwanzfedern;
  return { fluegel: fluegelfedern(A.fluegel).map(f => z(A.schwinge[f.g], f.i, N[f.g])), schwanz: schwanzfedern(A.schwanz).map(f => z({ ...S.alle, ...(f.k === 0 ? S.innen : f.k === 5 ? S.aussen : {}), ...(S[f.k] || {}) }, f.k, 6)) };
}

/* ---------- Schnabel und Beine als Netze ---------- */
/* Schnabel bei x in der Vorlage: Mundspalte y, halbe Breite b, Höhe oben o und unten u. Mundwinkel 2.68, Spitze je nach Länge */
const horn = (x, H) => { const sp = 3.08 + .85 * H.l, r = max(0, sp - x), q = min(1.06, r / (sp - 2.68)), k = H.kegel, kz = min(1, .25 + .75 * H.l), y = 5.56 - .29 * kz * mi(1, .75, k) * pow(q, 2.6) - H.bogen * .5 * pow(max(0, 1 - q), 2); return { sp, q: 1.6 + 7 * auf(3.12, 2.80, x), y, b: .215 * H.b * mi(1, 1.5, k) * pow(q, mi(.9, .75, k)) + .23 * min(1, H.b * H.b) * mi(1, .12, k) * auf(3.05, 2.62, x) + .006, o: .005 + .117 * H.h * mi(1, 2.7, k) * pow(q, mi(.5, .72, k)), u: max(.004, .004 + H.h * mi(1, 1.25, k) * (.377 * pow(q, 1.3) - .29 * kz * mi(1, .45, k) * pow(q, 2.6))) }; };
function schnabelnetz(oben, H, kp) { // Querschnitt läuft vom Ansatz zur Spitze
  const P = [], D = [], N = 22, K = 16, x0 = 2.62, L = horn(3, H).sp - x0 - (oben ? 0 : .04 + H.haken * .10), co = H.oben, cu = H.unten, cr = H.rand || v.mi(co, cu, .5), cs = H.spitze;
  for (let i = 0; i <= N; i++) { const t = i / N, x = x0 + pow(t, .9) * L, s0 = horn(x, H), y0 = s0.y - (oben ? H.haken * .16 * pow(max(0, t - .72) / .28, 2) : 0), quer = H.kreuz * .10 * (oben ? 1 : -1) * pow(max(0, t - .5) / .5, 2), b = s0.b * (i === N ? .3 : 1), h = (oben ? s0.o : s0.u) * (i === N ? .3 : 1), lippe = .030 * auf(3.2, 2.9, x);
    for (let j = 0; j <= K; j++) { const w = PI * j / K, zz = cos(w) * b, s = pow(sin(w), s0.q) + (sin(w) > .3 ? 1 : sin(w) / .3) * lippe / h * (1 - pow(sin(w), s0.q)); const kante = abs(cos(w)); let c = oben ? v.mi(co, cr, pow(kante, 5)) : v.mi(cu, v.m(cu, 1.08), kante); if (cs) c = v.mi(c, cs, auf(H.spitzeab ?? .5, 1, t)); c = v.m(c, 1); P.push([kp([x, y0 + (oben ? 1 : -1) * s * h, zz + quer]), c, .0]); }
    /* Innenseite: gelblicher Rachen */ for (let j = 0; j <= 4; j++) { const zz = mi(-b, b, j / 4) * .97; P.push([kp([x, y0 + (oben ? 1 : -1) * .028 * (1 - t) * (1 - pow(j / 2 - 1, 2)), zz + quer]), v.mi(v.mi([196, 128, 52], [150, 100, 62], auf(.35, .95, t)), oben ? co : cu, min(1, H.kreuz * 2) * auf(.35, .55, t)), 0]); } }
  const R = K + 6; for (let i = 0; i < N; i++) for (let j = 0; j < R - 1; j++) { if (j === K) continue; const a = i * R + j; D.push(a, a + 1, a + R, a + 1, a + R + 1, a + R); }
  return { P, D };
}
function normalen(P, D) { const n = P.map(() => [0, 0, 0]); for (let i = 0; i < D.length; i += 3) { const [a, b, c] = [D[i], D[i + 1], D[i + 2]], f = v.x(v.p(P[b], P[a], -1), v.p(P[c], P[a], -1)); for (const k of [a, b, c]) n[k] = v.p(n[k], f); } return n.map(v.e); }

/* ---------- Grafikkarte ---------- */
const PROG = { feder: [V_FEDER, F_FEDER], fahne: [V_FAHNE, F_FAHNE], haut: [V_HAUT, F_HAUT], tief: [V_HAUT, F_TIEF], ftief: [V_FTIEF, F_TIEF] };
function starte(gl, a, b) { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, a], [gl.FRAGMENT_SHADER, b]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); p["s" + t] = h; } gl.linkProgram(p); return p; }
/* Programme vorab anstoßen, die Grafikkarte übersetzt sie nebenher. Das Ergebnis bei bild() als wahl.progs mitgeben, dann gelten sie für alle Vögel dieser Leinwand */
const vorab = gl => Object.fromEntries(Object.entries(PROG).map(([n, x]) => [n, { p: starte(gl, ...x) }]));
/* wahl: boden(x, z) Höhe, schatten Größe der Schattenkarte, progs siehe vorab */
function bild(gl, bin, federbild, wahl = {}) {
  const kopf = new DataView(bin), bytes = new Uint8Array(bin), nJ = kopf.getUint32(0, true), art = JSON.parse(new TextDecoder().decode(bytes.subarray(4, 4 + nJ))), { nF, nV, nD } = art, ab0 = 4 + nJ;
  const FF = fluegelfedern(art.fluegel), SF = schwanzfedern(art.schwanz), NF = FF.length * 2 + SF.length, kp = p => [art.HALS[0] + (p[0] - .95) * art.kopf + art.hals[0], art.HALS[1] + (p[1] - 4.42) * art.kopf + art.hals[1], p[2] * art.kopf], rum = p => [p[0] * art.RUMPF[0], 3.3 + (p[1] - 3.3) * art.RUMPF[1], p[2] * art.RUMPF[2]];
  const progs = wahl.progs || {}; const prog = (n, a, b) => { if (progs[n]?.u) return; const p = progs[n]?.p || starte(gl, a, b); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(n + ": " + gl.getProgramInfoLog(p) + gl.getShaderInfoLog(p["s" + gl.VERTEX_SHADER]) + gl.getShaderInfoLog(p["s" + gl.FRAGMENT_SHADER])); const u = {}; for (let i = 0, k = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < k; i++) { const x = gl.getActiveUniform(p, i).name; u[x.replace("[0]", "")] = gl.getUniformLocation(p, x); } if (n === "fahne" || n === "ftief") u.uGx = [0, 1, 2].map(i => gl.getUniformLocation(p, `uG[${i}]`)); return progs[n] = { p, u }; };
  for (const n in PROG) prog(n, ...PROG[n]);
  const buf = (d, z = gl.ARRAY_BUFFER, w = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(z, b); gl.bufferData(z, d, w); return b; };
  const at = (i, n, t, norm, st, o, div = 0) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, t, norm, st, o); gl.vertexAttribDivisor(i, div); };
  const gitter = (n, m, von = 0) => { const P = [], D = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) P.push(i / n * 2 - 1, von + (1 - von) * j / m); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; D.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1); } return { P: new Float32Array(P), D: new Uint16Array(D) }; };
  /* Kleingefieder */
  const g1 = gitter(2, 4), vF = gl.createVertexArray(); gl.bindVertexArray(vF); buf(g1.P); at(0, 2, gl.FLOAT, false, 0, 0); buf(g1.D, gl.ELEMENT_ARRAY_BUFFER); buf(bytes.subarray(ab0, ab0 + nF * 36));
  at(1, 4, gl.SHORT, true, 36, 0, 1); at(2, 4, gl.BYTE, true, 36, 8, 1); at(3, 4, gl.BYTE, true, 36, 12, 1); for (let i = 0; i < 5; i++) at(4 + i, 4, gl.UNSIGNED_BYTE, true, 36, 16 + i * 4, 1);
  /* Haut: Datei hat 16 Byte je Punkt (Ort, Knochen, Gewicht, Normale, frei, Farbe, Schatten) */
  const oV = ab0 + nF * 36, vH = gl.createVertexArray(); gl.bindVertexArray(vH); { const f = new Float32Array(nV * 9), dv = kopf; const c = new Uint8Array(nV * 4); for (let i = 0; i < nV; i++) { const o = oV + i * 16; f.set([dv.getInt16(o, true) / 32767, dv.getInt16(o + 2, true) / 32767, dv.getInt16(o + 4, true) / 32767, 1, dv.getInt8(o + 8) / 127, dv.getInt8(o + 9) / 127, dv.getInt8(o + 10) / 127, dv.getUint8(o + 7) / 255, dv.getUint8(o + 6)], i * 9); c.set(bytes.subarray(o + 12, o + 16), i * 4); }
    buf(f); at(0, 4, gl.FLOAT, false, 36, 0); at(1, 4, gl.FLOAT, false, 36, 16); at(3, 1, gl.FLOAT, false, 36, 32); buf(c); at(2, 4, gl.UNSIGNED_BYTE, true, 4, 0); buf(new Uint16Array(bin.slice(oV + nV * 16, oV + nV * 16 + nD * 2)), gl.ELEMENT_ARRAY_BUFFER); }
  /* Festes: Schnabel oben (Knochen 1) und unten (eigener Knochen über Dreh), Augen */
  const fest = (P, D, C, A, B) => { const n = normalen(P, D), f = new Float32Array(P.length * 13); P.forEach((p, i) => f.set([...p, 1, ...n[i], 1, C[i][0] / 255, C[i][1] / 255, C[i][2] / 255, A[i], B], i * 13)); const o = { vao: gl.createVertexArray(), n: D.length }; gl.bindVertexArray(o.vao); buf(f); at(0, 4, gl.FLOAT, false, 52, 0); at(1, 4, gl.FLOAT, false, 52, 16); at(2, 4, gl.FLOAT, false, 52, 32); at(3, 1, gl.FLOAT, false, 52, 48); buf(new Uint16Array(D), gl.ELEMENT_ARRAY_BUFFER); return o; };
  const so = schnabelnetz(true, art.schnabel, kp), su = schnabelnetz(false, art.schnabel, kp); const S1 = fest(so.P.map(x => x[0]), so.D, so.P.map(x => x[1]), so.P.map(x => x[2]), 1), S2 = fest(su.P.map(x => x[0]), su.D, su.P.map(x => x[1]), su.P.map(x => x[2]), 1);
  const kugel = (m, r, B) => { const P = [], D = [], n = 32; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const a = PI * j / n, b = 2 * PI * i / n; P.push([m[0] + r * sin(a) * cos(b), m[1] + r * cos(a), m[2] + r * sin(a) * sin(b)]); } for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; D.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1); } const o = fest(P, D, P.map(() => [10, 8, 7]), P.map(() => 1), B); /* echte Kugelnormalen und Ort im Auge */ return o; };
  const AUGEN = [1, -1].map(s => { const { m: M0, n: N0, r } = art.auge, m = [M0[0], M0[1], s * M0[2]], z = [N0[0], N0[1], s * N0[2]], x = v.e(v.p([1, .04, 0], z, -v.k([1, .04, 0], z))); let y = v.x(z, x); if (y[1] < 0) y = v.m(y, -1); return { m, r, x, y, z, o: kugel(m, r, 1) }; });
  /* Beine: Schläuche, je Bild neu */
  const RING = 8, legV = new Float32Array(13 * 1400), legD = []; const vB = gl.createVertexArray(); gl.bindVertexArray(vB); const bB = buf(legV.byteLength, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); at(0, 4, gl.FLOAT, false, 52, 0); at(1, 4, gl.FLOAT, false, 52, 16); at(2, 4, gl.FLOAT, false, 52, 32); at(3, 1, gl.FLOAT, false, 52, 48); const bBD = buf(new Uint16Array(12000), gl.ELEMENT_ARRAY_BUFFER, gl.DYNAMIC_DRAW); let nB = 0, legFertig = false;
  /* Schwingen */
  const g2 = gitter(4, 10), vS = gl.createVertexArray(); gl.bindVertexArray(vS); buf(g2.P); at(0, 2, gl.FLOAT, false, 0, 0); buf(g2.D, gl.ELEMENT_ARRAY_BUFFER); const SW = 16, FA = new Float32Array(NF * SW), bS = buf(FA.byteLength, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); at(1, 4, gl.FLOAT, false, 64, 0, 1); at(2, 4, gl.FLOAT, false, 64, 16, 1); at(3, 4, gl.FLOAT, false, 64, 32, 1); at(4, 4, gl.FLOAT, false, 64, 48, 1);
  /* festes Aussehen je Feder */ const ST = new Uint8Array(NF * 20); [...art.federn.fluegel, ...art.federn.fluegel, ...art.federn.schwanz].forEach((x, i) => ST.set(x, i * 20)); const bST = buf(ST); const zeigerST = o => { gl.bindBuffer(gl.ARRAY_BUFFER, bST); for (let i = 0; i < 5; i++) at(5 + i, 4, gl.UNSIGNED_BYTE, true, 20, o * 20 + i * 4, 1); }; zeigerST(0); gl.bindVertexArray(null);
  const tF = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tF); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, federbild); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); const an = gl.getExtension("EXT_texture_filter_anisotropic"); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4);
  const SG = wahl.schatten || 1024, tS = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tS); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, SG, SG, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null); for (const [k, w] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, w);
  const fS = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fS); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tS, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null);

  /* ---------- Gelenke rechnen ---------- */
  const { HUEFTE, HALS, SCHW, KNIE, FERSE } = art, KIEFER = kp([2.62, 5.28, 0]), T0 = v.l(v.p(FERSE, KNIE, -1)), TARSUS = 1.62 * art.bein, HEBEN = (art.bein - 1) * 2.35, KOE = new Float32Array(art.koerper.flatMap(([m, r, w, k]) => [m[0], m[1], k, w, r[0], r[1], r[2], 0])), WG = art.fluegel.g * art.RUMPF[0], DK = art.beindicke;
  const boden = wahl.boden || (() => 0), lin = c => c.map(x => pow(x / 255, 2.2)), SCHIL = (() => { const S = art.schillern || {}, a = S.a || [40, 150, 110], b = S.b || [120, 60, 170]; return new Float32Array([a, b, S.schwanzA || a, S.schwanzB || b].flatMap(lin)); })();
  function gelenke(h) {
    const G = {}, rd = q.a(0, 1, 0, h.dreh), nk = h.nick + art.haltung * (1 - max(h.schwirr || 0, h.flug || 0) * .85), rk = q.mal(q.mal(rd, q.a(0, 0, 1, nk)), q.a(1, 0, 0, h.roll)); G.rd = rd; G.rk = rk;
    const hoch = boden(h.x, h.z), ort = [h.x, hoch + h.y + HUEFTE[1] + HEBEN - h.duck * min(1, art.bein), h.z]; const hv = q.dreh(rd, [HUEFTE[0] - .02, 0, 0]); const m = v.p(v.p(ort, [hv[0], 0, hv[2]]), q.dreh(rk, HUEFTE), -1); G.K = M.aus(rk, m);
    /* Kopf: Ausrichtung zur Standrichtung, nicht zum Körper, so bleibt er beim Knicksen ruhig */
    const lokal = q.mal(q.inv(q.mal(q.a(0, 0, 1, nk), q.a(1, 0, 0, h.roll))), q.mal(q.mal(q.a(0, 1, 0, h.kd), q.a(0, 0, 1, h.kn)), q.a(1, 0, 0, h.kr)));
    const qs = q.mal(q.mal(q.a(0, 0, 1, -h.schwanz), q.a(0, 1, 0, h.schwanzs)), [0, 0, 0, 1]);
    const Q = [[0, 0, 0, 1], lokal, qs], P = [[0, 0, 0], HALS, SCHW], E = [[0, 0, 0], [h.halsv, h.hals, 0], [0, 0, 0]];
    /* Beine: Fuß steht fest, Ferse wird aus zwei Längen gelöst */
    G.bein = []; const inv = q.inv(rk);
    for (let i = 0; i < 2; i++) {
      const s = i ? -1 : 1, F = h.fuss ? h.fuss[i] : (() => { const o = q.dreh(rd, [i ? .20 : .62, 0, .58 * s]); return [h.x + o[0], boden(h.x + o[0], h.z + o[2]) + h.y, h.z + o[2], h.dreh, 0]; })();
      const knie = M.punkt(G.K, [KNIE[0], KNIE[1], KNIE[2] * s]), fuss = [F[0], F[1] + .16, F[2]]; const ab = v.p(fuss, knie, -1), l = v.l(ab), r = v.m(ab, 1 / l); let a = T0, b = TARSUS; if (l > (a + b) * .995) { const k = l / ((a + b) * .995); a *= k; b *= k; } if (l < abs(a - b) * 1.02 + .02) { b = min(b, a + l * .96); }
      const c = klemm((a * a + l * l - b * b) / (2 * a * l), -1, 1), ho = a * sqrt(max(0, 1 - c * c)); let hin = q.dreh(rd, [-1, .15, .10 * s]); hin = v.e(v.p(hin, r, -v.k(hin, r))); const ferse = v.p(v.p(knie, r, a * c), hin, ho);
      G.bein.push({ ferse, fuss, F }); const A = v.e(v.p([FERSE[0], FERSE[1], FERSE[2] * s], [KNIE[0], KNIE[1], KNIE[2] * s], -1)), B = v.e(q.dreh(inv, v.p(ferse, knie, -1))); Q.push(q.von(A, B)); P.push([KNIE[0], KNIE[1], KNIE[2] * s]); E.push(v.m(B, a - T0)); }
    G.Q = Q; G.P = P; G.E = E;
    /* Unterschnabel: zusätzliche Drehung im Kopf */
    const qk = q.a(0, 0, 1, -h.schnabel * .72), qo = q.a(0, 0, 1, h.schnabel * .28); G.unten = [q.mal(lokal, qk), v.p(q.dreh(lokal, v.p(KIEFER, HALS, -1)), q.dreh(q.mal(lokal, qk), v.p(KIEFER, HALS, -1)), -1)]; G.oben = [q.mal(lokal, qo), v.p(q.dreh(lokal, v.p(KIEFER, HALS, -1)), q.dreh(q.mal(lokal, qo), v.p(KIEFER, HALS, -1)), -1)];
    return G;
  }
  /* Rahmen einer Fläche als Matrix: Spalten X, Y, N im Körper */
  const rahmen = (K, X, Y, N, o) => { const m = new Float32Array([...X, 0, ...Y, 0, ...N, 0, ...o, 1]); return M.mal(K, m); };
  function schwingen(h, G) {
    let j = 0; const GM = [], GR = [];
    for (const s of [1, -1]) {
      const o = s > 0 ? h.fr : h.fl, w = s > 0 ? h.sr : h.sl, vw = s > 0 ? h.vr : h.vl, t = auf(0, 1, o);
      /* angelegt: am Körper entlang, Fläche zeigt zur Seite. offen: waagerecht, Schlag um die Längsachse */
      const hg = h.hang * (1 - t); const pl = h.plust; const Xz = v.e([-1, -.308 - .20 * hg - (art.fluegel.fall || 0) - .11 * (art.senk || 0), .022 + .10 * hg]), Nz0 = [-.05, .214, 1]; const Nz = v.e(v.p(Nz0, Xz, -v.k(Nz0, Xz))), qz = q.achsen(Xz, v.x(Nz, Xz), Nz);
      const fw = q.a(1, 0, 0, -w), Xo = q.dreh(fw, v.e([-1, vw, 0])), Yo = q.dreh(fw, [0, 0, 1]), qo = q.achsen(Xo, Yo, v.x(Xo, Yo)); const r = q.misch(qz, qo, t);
      const X = q.dreh(r, [1, 0, 0]), Y = q.dreh(r, [0, 1, 0]), N = q.dreh(r, [0, 0, 1]), ur = v.mi(rum([1.08 + (art.fluegel.vor || 0), 4.50 - .06 * hg + (art.fluegel.hoch || 0) - .10 * (art.senk || 0), 1.73 + .14 * hg]), rum([.95, 4.10, .95]), t); const sp = a => [a[0], a[1], a[2] * s]; const Yk = Y;
      GM.push(rahmen(G.K, sp(v.m(X, WG)), sp(v.m(Yk, WG)), sp(v.m(N, WG)), sp(ur))); GR.push([mi(.472, .10, t), mi(.394, .8, t), mi(.055, .0, t), s > 0 ? 1 : -1]);
      const gz = [.18, PI - .42, .40], go = [.95, 1.98, 1.50], g = [0, 1, 2].map(i => mi(gz[i], go[i], t)), S = [0, 0], El = [OBERARM * cos(g[0]), OBERARM * sin(g[0])], Ha = [El[0] + UNTERARM * cos(g[1]), El[1] + UNTERARM * sin(g[1])], Sp = [Ha[0] + HAND * cos(g[2]), Ha[1] + HAND * sin(g[2])];
      const va = [-sin(g[1]) * -1, cos(g[1]) * -1]; /* Vorderkante des Unterarms */ const vk = [mi(0, -1, t), mi(1, .1, t)];
      for (const f of FF) { const A = f.k === "hand" ? Ha : El, B = f.k === "hand" ? Sp : Ha; const vor = (f.vor || 0); const wi = mi(f.zu, f.of, t), kl = f.un ? mi(.25, 1, t) : 1; const vt = min(1, vor / .98), px = mi(A[0], B[0], f.t), py = mi(A[1], B[1], f.t); FA.set([mi(px - vor * .22, vor && !f.un ? mi(px, Ha[0] * f.t - .10, vt) : px - vor, t), mi(py - vor * .02, vor && !f.un ? mi(py, Ha[1] * f.t, vt) : py, t), wi, f.h * mi(1, .7, t), f.L * kl, f.B * kl, mi(f.bz, f.bo, t), s > 0 ? 0 : 1, f.c[0] / 255, f.c[1] / 255, f.c[2] / 255, f.dk || 0, f.m, (j * .377) % 1, f.n, f.sp], j * SW); j++; }
    }
    /* Schwanz */
    const qs = q.mal(G.Q[2], q.a(0, 0, 1, art.schwanz.w)), X = q.dreh(qs, v.e([-1, .70, 0])), N = q.dreh(qs, v.e([.70, 1, 0])), Y = q.dreh(qs, [0, 0, 1]), o = v.p(v.p(q.dreh(qs, [-.02, .01, 0]), SCHW), v.p(v.m(X, .22), N, .10)); GM.push(rahmen(G.K, X, Y, N, o)); GR.push([.55 * (1 - h.faecher * .8), 0, .012, 1]);
    for (const f of SF) { const w = f.s * (f.k + .5) * mi(.022, .155, h.faecher); FA.set([0, f.s * (.05 + f.k * .035), w, f.h, f.L, .215 * art.schwanz.b * (f.spiess ? .8 : 1), f.s * (f.spiess ? -.02 : .04), 2, 120 / 255, 82 / 255, 55 / 255, f.k > 3 ? .8 : 0, 6, (j * .377) % 1, 9.5, f.spiess ? .30 : .86], j * SW); j++; }
    return { GM, GR };
  }
  function beine(G) {
    let n = 0; const D = []; const schlauch = (P, R, C, art) => { const a = n; let oben = [0, 0, 1]; for (let i = 0; i < P.length; i++) { const t = v.e(v.p(P[min(P.length - 1, i + 1)], P[max(0, i - 1)], -1)); let A = v.e(v.x(t, abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0])); if (i && v.k(A, oben) < 0) A = v.m(A, -1); oben = A; const B = v.x(t, A), c = Array.isArray(C[0]) ? C[i] : C, s = art ? i / (P.length - 1) : 0;
        for (let k = 0; k < RING; k++) { const w = 2 * PI * k / RING, d = v.p(v.m(A, cos(w)), B, sin(w)), p = v.p(P[i], d, R[i]); legV.set([p[0], p[1], p[2], 1, d[0], d[1], d[2], 1, c[0] / 255, c[1] / 255, c[2] / 255, art ? .03 + .94 * (art < 1 ? s * art : s) : 0, 0], n * 13); n++; } }
      if (!legFertig) for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < RING; k++) { const x = a + i * RING + k, y = a + i * RING + (k + 1) % RING; D.push(x, y, x + RING, y, y + RING, x + RING); } };
    /* Mundwinkel: gelbe Haut spannt sich zwischen Ober- und Unterschnabel */
    { const anKopf = (p, [Q, w]) => M.punkt(G.K, v.p(v.p(q.dreh(Q, v.p(kp(p), HALS, -1)), HALS), v.p(G.E[1], w))); const m = 7; for (const s of [1, -1]) { const a = n; for (let i = 0; i <= m; i++) { const x0 = 2.64 + i / m * .52, h0 = horn(x0, art.schnabel), b = h0.b * .93 * s, p = [x0, h0.y, b], o = anKopf(p, G.oben), u = anKopf(p, G.unten), e = i / m, zieh = e * e * .35; const mitte = v.mi(o, u, .5), hinten = anKopf([2.60, 5.32, b * .8], G.oben); for (let k = 0; k < 4; k++) { const w = k / 3, r = v.mi(o, u, w), tief = 4 * w * (1 - w) * zieh; const x = v.mi(r, hinten, tief); const N = q.dreh(G.rk, [0, 0, s]); legV.set([x[0], x[1], x[2], 1, N[0], N[1], N[2], 1, mi(196, 214, e) / 255, mi(104, 146, abs(w - .5) * 2) / 255, mi(48, 62, e) / 255, 0, 0], n * 13); n++; } } if (!legFertig) for (let i = 0; i < m; i++) for (let k = 0; k < 3; k++) { const x = a + i * 4 + k; D.push(x, x + 1, x + 4, x + 1, x + 5, x + 4); } } 
      /* Rachen: Rückwand, nach hinten gewölbt */ const a = n, h0 = horn(2.92, art.schnabel), b = h0.b * .97; for (let i = 0; i <= 6; i++) for (let k = 0; k <= 4; k++) { const z = mi(-b, b, i / 6), w = k / 4, p = [2.92, h0.y, z], o = anKopf(p, G.oben), u = anKopf(p, G.unten), h = anKopf([2.60, 5.33, z * .6], G.oben), x = v.mi(v.mi(o, u, w), h, .22 * 4 * w * (1 - w) * (1 - pow(i / 3 - 1, 2))), N = q.dreh(G.rk, [1, 0, 0]), d = 4 * w * (1 - w); legV.set([x[0], x[1], x[2], 1, N[0], N[1], N[2], 1, mi(200, 120, d) / 255, mi(120, 52, d) / 255, mi(54, 28, d) / 255, 0, 0], n * 13); n++; } if (!legFertig) for (let i = 0; i < 6; i++) for (let k = 0; k < 4; k++) { const x = a + i * 5 + k; D.push(x, x + 1, x + 5, x + 1, x + 6, x + 5); } }
    const haut = art.beinfarbe, hell = v.m(haut, 1.16), FL = mi(1, art.bein, .4);
    for (const { ferse: a, fuss: b, F } of G.bein) {
      const r = v.p(b, a, -1), P = [], R = []; for (let i = 0; i <= 14; i++) { const t = i / 14 * 1.0; P.push(v.p(v.p(a, r, t), v.e(q.dreh(G.rd, [1, 0, 0])), -.035 * sin(t * PI))); R.push((.072 + .030 * exp(-t * t * 90) + .022 * exp(-(1 - t) * (1 - t) * 80)) * DK * (art.beine.befiedert ? 1.9 : 1)); } schlauch(P, R, art.beine.befiedert || haut, art.beine.befiedert ? 0 : 1);
      const zu = F[4] || 0, fd = q.a(0, 1, 0, F[3]);
      for (const [w, L0] of [[.40, .78], [0, 1.02], [-.38, .86], [PI, .62]]) { const L = L0 * FL * (L0 < .7 ? art.beine.zehe : 1); const hint = abs(w) > 3, ri = q.dreh(q.mal(fd, q.a(0, 1, 0, w)), [1, 0, 0]), T = [], Q = [], C = []; const m = 9;
        for (let i = 0; i <= m; i++) { const t = i / m; const buck = .075 * abs(sin(t * PI * (hint ? 2 : 3))) * (1 - t * .5); let x = L * t, y = mi(.0, -.10, auf(0, .25, t)); let p = v.p(b, ri, x); const gr = boden(p[0], p[2]); p[1] = mi(gr + (F[1] - boden(F[0], F[2])) + mi(.16, .052, auf(0, .3, t)) + buck * .5, p[1], 0); if (zu) { const k = zu * t * 2.4, z = [0, 0]; const e = v.p(b, v.p(v.m(ri, sin(k) / max(.01, zu * 2.4) * L), [0, 1, 0], -(1 - cos(k)) / max(.01, zu * 2.4) * L)); p = v.mi(p, e, min(1, zu * 1.6)); } T.push(p); Q.push((mi(.066, .042, t) + .010 * abs(sin(t * PI * 3))) * DK); C.push(v.mi(haut, hell, t * .6)); } schlauch(T, Q, C, .55);
        const e = T[m], ri2 = v.e(v.p(T[m], T[m - 1], -1)), kl = hint ? .46 * art.beine.kralle : .30, K = [], KR = []; for (let i = 0; i <= 5; i++) { const t = i / 5; let p = v.p(v.p(e, ri2, kl * sin(t * 1.35) / 1.35), [0, 1, 0], (.075 * sin(t * PI) - .10 * t * t) * (hint ? 1.3 : 1)); if (!zu) p[1] = max(p[1], boden(p[0], p[2]) + .012 + F[1] - boden(F[0], F[2])); K.push(p); KR.push(mi(.036, .005, pow(t, .8))); } schlauch(K, KR, art.krallen, 0); }
    }
    gl.bindVertexArray(vB); gl.bindBuffer(gl.ARRAY_BUFFER, bB); gl.bufferSubData(gl.ARRAY_BUFFER, 0, legV.subarray(0, n * 13)); if (!legFertig) { gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bBD); gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER, 0, new Uint16Array(D)); nB = D.length; legFertig = true; }
  }

  /* ---------- Zeichnen ---------- */
  const B = { art, nF, Dreiecke: 0, sonne: v.e([.35, .80, .62]), sf: [1.75, 1.66, 1.52], himmel: [.43, .46, .50], grund: [.15, .14, .11], hell: .77, dichte: 1, tS, uL: null, gelenke };
  const Qf = new Float32Array(20), Pf = new Float32Array(20), Ef = new Float32Array(20);
  B.zeichne = (h, kam, ziel = {}) => {
    /* kam: { V: Blick × Linse, auge } · ziel: { fb, x, y, w, h, klar } */
    const G = gelenke(h), sch = schwingen(h, G); let tri = 0; B.flaechen = sch; B.fahnen = FA; beine(G); gl.bindVertexArray(vS); gl.bindBuffer(gl.ARRAY_BUFFER, bS); gl.bufferSubData(gl.ARRAY_BUFFER, 0, FA);
    const mitte = M.punkt(G.K, [.2, 3.4, 0]), uL = M.mal(M.flach(7.5, 1, 40), M.blick(v.p(mitte, B.sonne, 20), mitte)); B.uL = uL; B.letzte = G;
    const setze = (E, extra) => { gl.useProgram(E.p); const u = E.u; if (u.uK) gl.uniformMatrix4fv(u.uK, false, G.K); const Q = [G.Q[0], (extra || G).kopfQ || G.Q[1], G.Q[2], G.Q[3], G.Q[4]]; Q.forEach((a, i) => { Qf.set(a, i * 4); Pf.set(G.P[i], i * 4); Ef.set(G.E[i], i * 4); }); if (extra && extra.v) Ef.set(v.p(G.E[1], extra.v), 4); if (u.uQ) { gl.uniform4fv(u.uQ, Qf); gl.uniform4fv(u.uP, Pf); gl.uniform4fv(u.uE, Ef); }
      gl.uniformMatrix4fv(u.uV, false, kam.V); gl.uniformMatrix4fv(u.uL, false, uL); gl.uniform3fv(u.uAuge, kam.auge); gl.uniform3fv(u.uSonne, B.sonne); gl.uniform3fv(u.uSF, B.sf); gl.uniform3fv(u.uHimmel, B.himmel); gl.uniform3fv(u.uBoden, B.grund); gl.uniform1f(u.uAlles, B.hell); gl.uniform1i(u.uF, 0); gl.uniform1i(u.uSch, 1); if (u.uG) { sch.GM.forEach((m, i) => gl.uniformMatrix4fv(u.uGx[i], false, m)); gl.uniform4fv(u.uR, sch.GR.flat()); gl.uniform4fv(u.uKoe, KOE); if (u.uSchil) gl.uniform3fv(u.uSchil, SCHIL); gl.uniform1f(u.uPlust, h.plust); } if (u.uMass) gl.uniform1f(u.uMass, art.mass); return u; };
    const netz = (o, n, typ) => { gl.bindVertexArray(o); gl.drawElements(gl.TRIANGLES, n, typ || gl.UNSIGNED_SHORT, 0); tri += n / 3; };
    const teile = E => { let u = setze(E); gl.uniform1f(u.uTief, E === progs.tief ? 1 : 0); gl.uniform1f(u.uFest, 0); if (u.uArt) gl.uniform1f(u.uArt, 0); netz(vH, nD); u = setze(E, { kopfQ: G.oben[0], v: G.oben[1] }); gl.uniform1f(u.uFest, 1); if (u.uArt) gl.uniform1f(u.uArt, 1); netz(S1.vao, S1.n); setze(E, { kopfQ: G.unten[0], v: G.unten[1] }); netz(S2.vao, S2.n); setze(E); gl.uniform1f(u.uFest, 2); netz(vB, nB); return u; };
    const schw = h.schwirr > .02;
    /* 1. Schatten der Sonne */
    gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, null); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tF);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fS); gl.viewport(0, 0, SG, SG); gl.clear(gl.DEPTH_BUFFER_BIT); teile(progs.tief); setze(progs.ftief); gl.bindVertexArray(vS); gl.drawElementsInstanced(gl.TRIANGLES, g2.D.length, gl.UNSIGNED_SHORT, 0, NF); tri += NF * g2.D.length / 3;
    gl.bindFramebuffer(gl.FRAMEBUFFER, ziel.fb || null); gl.viewport(ziel.x || 0, ziel.y || 0, ziel.w || gl.drawingBufferWidth, ziel.h || gl.drawingBufferHeight); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tS); gl.activeTexture(gl.TEXTURE0);
    if (ziel.vorher) ziel.vorher(uL, tS); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.CULL_FACE); gl.bindTexture(gl.TEXTURE_2D, tF);
    /* 2. Haut, Schnabel, Beine, Augen */
    let u = teile(progs.haut); gl.uniform1f(u.uFest, 1); gl.uniform1f(u.uArt, 2); gl.uniform4f(u.uLid, h.lid, 0, 0, 0); const uA = u.uAugeM; gl.uniform3fv(u.uIris, lin(art.auge.iris)); gl.uniform3fv(u.uRing, lin(art.auge.ring)); gl.uniform3fv(u.uUm, lin(h.lid > .25 && art.auge.lid || art.auge.um)); for (const A of AUGEN) { /* Ort im Auge, auf Radius eins */ gl.uniform3fv(u.uKopfX, v.m(A.x, 1 / A.r)); gl.uniform3fv(u.uKopfY, v.m(A.y, 1 / A.r)); gl.uniform3fv(u.uKopfZ, v.m(A.z, 1 / A.r)); gl.uniform3fv(uA, A.m); netz(A.o.vao, A.o.n); }
    /* 3. Federn: Deckung über die Mehrfachabtastung, keine Sortierung nötig */
    gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.enable(gl.BLEND); if (ziel.klar) gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); else gl.blendFuncSeparate(gl.ONE, gl.ZERO, gl.ONE, gl.ONE); /* klar: durchsichtiger Grund, Ränder sonst zu hell */
    if (!schw || h.schwirr < 1) { u = setze(progs.fahne); gl.uniform1f(u.uUn, 0); gl.bindVertexArray(vS); gl.drawElementsInstanced(gl.TRIANGLES, g2.D.length, gl.UNSIGNED_SHORT, 0, NF); tri += NF * g2.D.length / 3; }
    else { u = setze(progs.fahne); gl.uniform1f(u.uUn, 0); gl.bindVertexArray(vS); zeigerST(FF.length * 2); gl.bindBuffer(gl.ARRAY_BUFFER, bS); for (let i = 0; i < 4; i++) gl.vertexAttribPointer(1 + i, 4, gl.FLOAT, false, 64, i * 16 + FF.length * 2 * 64); gl.drawElementsInstanced(gl.TRIANGLES, g2.D.length, gl.UNSIGNED_SHORT, 0, SF.length); for (let i = 0; i < 4; i++) gl.vertexAttribPointer(1 + i, 4, gl.FLOAT, false, 64, i * 16); zeigerST(0); gl.bindBuffer(gl.ARRAY_BUFFER, bS); }
    u = setze(progs.feder); if (u.uSchil) gl.uniform3fv(u.uSchil, SCHIL.subarray(0, 6)); const zahl = floor(nF * B.dichte); gl.uniform1f(u.uPlust, h.plust); gl.uniform1f(u.uKehle, h.kehle); gl.uniform1f(u.uKinn, h.schnabel); gl.uniform1f(u.uAtem, h.atem); gl.uniform1f(u.uZeit, h.zeit || 0); gl.uniform1f(u.uZitt, h.zittern); gl.uniform1f(u.uBreit, 1 / sqrt(B.dichte)); gl.uniform1f(u.uDeck, .35); gl.uniform3fv(u.uWind, h.wind || [0, 0, 0]); gl.bindVertexArray(vF); gl.drawElementsInstanced(gl.TRIANGLES, g1.D.length, gl.UNSIGNED_SHORT, 0, zahl); tri += zahl * g1.D.length / 3;
    gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.disable(gl.BLEND);
    /* 4. Schwirrflug: mehrere Augenblicke eines Flügelschlags übereinander */
    if (schw) { /* langsame Schläger verwischen weniger */ const hz = art.wesen.schlag || 15, tr = auf(4, 19, hz), n = floor(mi(5, 9.9, tr)), spanne = min(.32, hz / 62); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); for (let i = 0; i < n; i++) { const p = (h.phase || 0) + (i / n - .5) * spanne * 2 * PI, k = Object.assign({}, h, schlag(p, h)); const s2 = schwingen(k, G); gl.bindVertexArray(vS); gl.bindBuffer(gl.ARRAY_BUFFER, bS); gl.bufferSubData(gl.ARRAY_BUFFER, 0, FA); u = setze(progs.fahne); s2.GM.forEach((m, j) => gl.uniformMatrix4fv(u.uGx[j], false, m)); gl.uniform4fv(u.uR, s2.GR.flat()); gl.uniform1f(u.uUn, mi(.60, .25, tr) * h.schwirr); gl.drawElementsInstanced(gl.TRIANGLES, g2.D.length, gl.UNSIGNED_SHORT, 0, FF.length * 2); tri += FF.length * 2 * g2.D.length / 3; } gl.depthMask(true); gl.disable(gl.BLEND); }
    gl.bindVertexArray(null); B.Dreiecke = tri; return G;
  };
  return B;
}
/* Ein Flügelschlag: ab mit offener Schwinge, auf mit halb gefalteter */
function schlag(p, h) { const a = sin(p), auf_ = max(0, cos(p)); const f = mi(1, .60, auf_ * .9), w = .10 + a * .98 + (h.schlagmitte || 0); return { fl: f, fr: f, sl: w, sr: w, vl: -.30 * cos(p), vr: -.30 * cos(p) }; }
return { bild, vorab, haltung, schlag, horn, stil, M, v, q, auf, mi, klemm };
})();

/* Säugetiere in 3D, Teil 2: Zeichnen. Ein geschlossener Körper mit Knochen, darüber Fellbüschel, die sich mitbewegen.
   const B = Saeuger3D.bild(gl, bin, { boden })   B.zeichne(haltung, { V, auge }, { fb, x, y, w, h, vorher(uL, tS), klar }) */
(() => {
"use strict";
const S = Saeuger3D, { v, q, M } = S, { sin, cos, PI, pow, sqrt, floor, min, max, abs, random } = Math;
const LIN = `vec3 lin(vec3 c){return c*c*(c*.305306+.682171)+c*.0125229;}`;
const KN = `uniform vec4 uB[87];uniform float uMass;
void haut(ivec4 b,vec4 w,inout vec3 p,inout vec3 n,inout vec3 d){vec4 X=vec4(0),Y=X,Z=X;for(int i=0;i<4;i++){int k=b[i]*3;X+=uB[k]*w[i];Y+=uB[k+1]*w[i];Z+=uB[k+2]*w[i];}vec4 q=vec4(p,1);p=vec3(dot(X,q),dot(Y,q),dot(Z,q));n=normalize(vec3(dot(X.xyz,n),dot(Y.xyz,n),dot(Z.xyz,n)));d=normalize(vec3(dot(X.xyz,d),dot(Y.xyz,d),dot(Z.xyz,d)));}`;
const LICHT = `uniform vec3 uSonne,uSF,uHimmel,uBoden,uAuge;uniform highp sampler2DShadow uSch;uniform float uAlles;
float schat(vec3 s,float w){float r=0.;float a=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*6.283;mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a));for(int i=0;i<5;i++){float f=float(i),k=sqrt((f+.5)/5.);r+=texture(uSch,vec3(s.xy+m*vec2(cos(f*2.4),sin(f*2.4))*k*w,s.z));}return r/5.;}
vec3 fuell(vec3 N,vec3 V){return vec3(.36,.34,.30)*(.3+.7*max(0.,dot(N,V)));}
vec3 um(vec3 N){return mix(uBoden,uHimmel,N.y*.5+.5);}
vec3 ton(vec3 c){c=max(vec3(0),c*uAlles);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.86);float m=max(c.r,max(c.g,c.b));c*=(1.-exp(-m*1.15))/max(m,1e-4);c=pow(clamp(c,0.,1.),vec3(1./2.2));return mix(c,c*c*(3.-2.*c),.60);}`;
const V_HAUT = `#version 300 es
precision highp float;precision highp int;layout(location=0)in vec4 iP;layout(location=1)in vec4 iN;layout(location=2)in vec4 iD;layout(location=3)in vec4 iC;layout(location=4)in uvec4 iB;layout(location=5)in vec4 iW;${KN}${LIN}
uniform mat4 uV,uL;uniform float uTief,uAtem;out vec3 vN,vP,vC,vS,vD,vO,vDo;out float vA,vL;flat out float vArt;
void main(){vec3 p=iP.xyz*uMass,n=normalize(iN.xyz),d=normalize(iD.xyz+vec3(1e-4));vO=p;vDo=d;vArt=floor(iN.w*127.+.5);vL=iP.w*uMass;p+=n*uAtem*.22*smoothstep(-13.,0.,p.x)*smoothstep(13.,5.,p.x)*smoothstep(7.,14.,p.y);haut(ivec4(iB),iW,p,n,d);vP=p;vN=n;vD=d;vC=lin(iC.rgb);vA=iC.a;vec4 s=uL*vec4(p+n*.35,1.);vS=s.xyz*.5+.5;vS.z-=.0022;gl_Position=(uTief>.5?uL:uV)*vec4(p,1.);}`;
const F_HAUT = `#version 300 es
precision highp float;in vec3 vN,vP,vC,vS,vD,vO,vDo;in float vA,vL;flat in float vArt;out vec4 o;uniform vec3 uMitte;${LICHT}
float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}float n3(vec3 p){vec3 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 N=normalize(vN),V=normalize(uAuge-vP);if(dot(N,V)<0.)N=-N;float s=schat(vS,.004);vec3 c=vC,H=normalize(uSonne+V);float nl=dot(N,uSonne);vec3 li;
  if(vArt<.5){/* kurzes Fell zwischen den Büscheln */vec3 T=normalize(vD),g=vO-uMitte*smoothstep(uMitte.x-5.,uMitte.x-2.,vO.x);g-=normalize(vDo)*dot(g,normalize(vDo))*.93;float gr=mix(1.,.55,smoothstep(1.,3.,vL)),t=smoothstep(.2,.8,n3(g*5.*gr)*.45+n3(g*12.*gr)*.55);c*=mix(.58,1.30,t)*mix(1.,.80,smoothstep(.8,2.6,vL));float th=dot(T,uSonne),di=mix(clamp((nl+.35)/1.35,0.,1.),sqrt(max(0.,1.-th*th))*clamp(nl*1.2+.25,0.,1.),.4);li=uSF*di*mix(s,1.,.08)+um(N)+fuell(N,V);o=vec4(ton(c*li*mix(.35,1.,vA)),1.);}
  else{float rau=n3(vO*(vArt<1.5?22.:9.));N=normalize(N+(rau-.5)*(vArt<1.5?.28:.08));float g=vArt<1.5?16.:vArt<2.5?60.:40.,st=vArt<1.5?.055:vArt<2.5?.25:vArt<3.5?.10:.35;if(vArt>1.5&&vArt<2.5)c*=mix(.25,1.,vA);li=uSF*clamp((nl+.1)/1.1,0.,1.)*s+um(N)+fuell(N,V);float fr=pow(1.-max(0.,dot(N,V)),4.);o=vec4(ton(c*mix(.8,1.1,rau)*li*mix(.45,1.,vA)+uSF*pow(max(0.,dot(N,H)),g)*st*s+uHimmel*(fr*.14+.012)),1.);}
}`;
const V_FELL = `#version 300 es
precision highp float;precision highp int;layout(location=0)in vec2 a;layout(location=1)in vec4 iP;layout(location=2)in vec4 iN;layout(location=3)in vec4 iD;layout(location=4)in vec4 iA;layout(location=5)in vec4 iC;layout(location=6)in uvec4 iB;layout(location=7)in vec4 iW;layout(location=8)in vec4 iX;${KN}${LIN}
uniform mat4 uV,uL;uniform vec3 uAuge,uWind;uniform float uStraub,uAtem,uBreit,uZeit;out vec2 u;out vec3 vN,vT,vP,vS,vA,vB;out vec4 vM;
void main(){vec3 p=iP.xyz*uMass,n=normalize(iN.xyz),d=normalize(iD.xyz);float L=iP.w*uMass,z=iN.w,f=a.y,steif=iD.w,ab=iX.y*2.55*L;p+=n*uAtem*.22*smoothstep(-13.,0.,p.x)*smoothstep(13.,5.,p.x)*smoothstep(7.,14.,p.y);haut(ivec4(iB),iW,p,n,d);vec3 s=normalize(cross(n,d));
  float br=max(ab*1.25,L*.17)*uBreit,heb=mix(.20,.52,steif)+.10*iX.x+.65*uStraub,fall=mix(.10,.30,steif)*(1.-uStraub*.5);
  vec3 r=p-n*.04*L+d*L*f*(1.-.25*uStraub)+n*L*(heb*f-fall*f*f)+s*(a.x*br*(1.-.12*f)+z*.20*L*f*f);r.y-=.05*L*f*f;r-=n*a.x*a.x*br*.28;r+=uWind*L*f*f*(.6+.6*z);
  vT=normalize(d+n*(heb-2.*fall*f)+s*z*.3*f);vN=normalize(n-d*(heb-2.*fall*f)*.6+s*a.x*.45);vP=r;u=a;vA=lin(iA.rgb);vB=lin(iC.rgb);vM=vec4(iA.a,iC.a,iX.x,L);vec4 q=uL*vec4(r+n*.45,1.);vS=q.xyz*.5+.5;vS.z-=.0024;
  float hin=dot(n,normalize(uAuge-p));gl_Position=hin<-.45?vec4(2,2,2,1):uV*vec4(r,1.);}`;
const F_FELL = `#version 300 es
precision highp float;in vec2 u;in vec3 vN,vT,vP,vS,vA,vB;in vec4 vM;out vec4 o;uniform sampler2D uF;${LICHT}
void main(){float k=floor(vM.z*3.999);vec2 t=vec2((k+.5+u.x*.49)*.25,u.y*.985+.005);vec4 f=texture(uF,t);float w=max(fwidth(u.x)*.5,fwidth(u.y));
  float a=clamp((f.g-.40)/max(fwidth(f.g),.10)+.5,0.,1.);a=max(a,smoothstep(.10,.30,w)*step(abs(u.x),.75)*step(u.y,.80));if(a<.08)discard;
  /* je Haar gemischt: unten Wolle, darüber helles Band, einzelne Haare mit dunkler Spitze. Übergänge je Haar versetzt, damit keine Schuppen entstehen */
  float h=u.y+(f.b-.5)*.50,hh=f.a;vec3 c=mix(vA*.74,vA,smoothstep(.0,.45,h));c=mix(c,vB,smoothstep(.22,.72,h)*mix(.35,1.,hh));c=mix(c,vec3(.020,.016,.014),vM.y*smoothstep(.50,.78,h)*smoothstep(.62,.48,hh));
  float st=mix(.58,1.42,f.r);c*=st*mix(.80,1.03,smoothstep(.0,.40,u.y));
  vec3 V=normalize(uAuge-vP),N=normalize(vN),T=normalize(vT+cross(vN,vT)*(f.b-.5)*.35);float nl=dot(N,uSonne),th=dot(T,uSonne),haar=sqrt(max(0.,1.-th*th)),s=mix(schat(vS,.007),1.,.10);
  float di=mix(clamp((nl+.38)/1.38,0.,1.),clamp(nl*1.3+.30,0.,1.)*haar,.45),rand=pow(1.-abs(dot(N,V)),3.);
  vec3 li=uSF*di*s+um(N)+fuell(N,V);li+=uSF*rand*.55*max(0.,dot(-V,uSonne)*.6+.45)*s+uHimmel*rand*.30;
  vec3 H=normalize(uSonne+V);float tv=dot(T,H),sp=pow(sqrt(max(0.,1.-tv*tv)),50.)*max(0.,nl+.15),tv2=dot(normalize(T+N*.14),H),sp2=pow(sqrt(max(0.,1.-tv2*tv2)),16.)*max(0.,nl+.1);
  o=vec4(ton(c*li*mix(.42,1.,vM.x)+uSF*s*f.r*(sp*.45+sp2*.12)*(c+.004)*smoothstep(.2,.6,u.y)),a);}`;
const V_AUGE = `#version 300 es
precision highp float;layout(location=0)in vec3 a;uniform vec4 uK[3];uniform vec3 uM,uX,uY,uZ;uniform float uR;uniform mat4 uV,uL;out vec3 l,vN,vP,vS;void main(){l=a;vec3 n=uX*a.x+uY*a.y+uZ*a.z;vec4 q=vec4(uM+n*uR,1);vP=vec3(dot(uK[0],q),dot(uK[1],q),dot(uK[2],q));vN=vec3(dot(uK[0].xyz,n),dot(uK[1].xyz,n),dot(uK[2].xyz,n));vec4 s=uL*vec4(vP+vN*.3,1);vS=s.xyz*.5+.5;vS.z-=.002;gl_Position=uV*vec4(vP,1);}`;
const F_AUGE = `#version 300 es
precision highp float;in vec3 l,vN,vP,vS;out vec4 o;uniform vec3 uIris,uUm,uRing;uniform vec4 uLid;${LICHT}
void main(){vec3 N=normalize(vN),V=normalize(uAuge-vP);float s=schat(vS,.004);vec2 g=l.xy-uLid.yz*.24;float r=length(g);
  vec3 c=mix(vec3(.004,.003,.003),uIris*(.7+.5*smoothstep(.60,.42,r)),smoothstep(uLid.w,uLid.w+.05,r));c=mix(c,vec3(.010,.007,.006),smoothstep(.52,.66,r));
  vec3 R=reflect(-V,N);float fr=.04+.6*pow(1.-max(0.,dot(N,V)),5.);vec3 sp=mix(uBoden*.4,uHimmel*1.5,smoothstep(-.2,.5,R.y));vec3 e=c*(uHimmel*1.1+uSF*.5*s+.25)+sp*fr;
  vec3 re=normalize(cross(vec3(0,1,0),V)),gl=normalize(V+vec3(0,.62,0)+re*.14*sign(dot(re,uSonne)+.01));float gk=dot(N,gl);e+=vec3(1.,.98,.94)*(1.7*smoothstep(.974,.986,gk)+.07*smoothstep(.80,.97,gk));vec3 g2=normalize(V-vec3(0,.45,0)-re*.35);e+=vec3(.5,.48,.42)*.22*smoothstep(.955,.99,dot(N,g2));
  vec3 li=uSF*(max(0.,dot(N,uSonne))*.8+.1)*s+um(N)+fuell(N,V);
  /* Lidspalte: mandelförmig, vorn tiefer. Oberes Lid senkt sich beim Schließen */
  vec2 m=vec2(l.x*.985-l.y*.17,l.y*.985+l.x*.17);float ob=mix(.54,-.40,uLid.x)*sqrt(max(0.,1.-m.x*m.x*1.45))+.04,un=mix(-.60,-.42,uLid.x)*sqrt(max(0.,1.-m.x*m.x*1.45));float in_=min(ob-m.y,m.y-un);if(abs(m.x)>.83)in_=-.2;
  e*=mix(.35,1.,smoothstep(.0,.26,ob-m.y));float w=fwidth(in_)+.012;vec3 ra=mix(uUm,uRing,smoothstep(-.20,-.04,in_));ra=mix(ra,ra*2.2,smoothstep(-.10,-.05,in_)*smoothstep(-.01,-.05,in_)*step(m.y,0.)*1.3);vec3 hx=ra*li+uSF*.02*s*pow(max(0.,dot(N,normalize(uSonne+V))),18.);
  o=vec4(ton(mix(hx,e,smoothstep(-w,w,in_))),1.);}`;
const V_HAAR = `#version 300 es
precision highp float;layout(location=0)in vec4 a;layout(location=1)in vec4 b;uniform vec4 uK[3];uniform mat4 uV;uniform vec3 uAuge,uHx;uniform float uZeit;out float f;out vec3 n;void main(){f=a.w;vec3 d=normalize(b.xyz);vec3 q=a.xyz+d*b.w*0.;q+=uHx*vec3(.0,.10,.0)*f*b.w*.12;vec3 p=vec3(dot(uK[0],vec4(q,1)),dot(uK[1],vec4(q,1)),dot(uK[2],vec4(q,1)));vec3 t=vec3(dot(uK[0].xyz,d),dot(uK[1].xyz,d),dot(uK[2].xyz,d));vec3 s=normalize(cross(t,uAuge-p));float w=distance(uAuge,p);p+=s*sign(b.w)*max(.030*(1.-f*.85),w*.00028);n=normalize(cross(s,t));gl_Position=uV*vec4(p,1);}`;
const F_HAAR = `#version 300 es
precision highp float;in float f;in vec3 n;out vec4 o;${LICHT}void main(){o=vec4(ton(vec3(.80,.77,.70)*(uSF*.55+uHimmel)),mix(.85,.45,f));}`;
const F_TIEF = `#version 300 es
precision highp float;out vec4 o;void main(){o=vec4(1);}`;
const V_FTIEF = V_FELL.replace("gl_Position=hin<-.45?vec4(2,2,2,1):uV*vec4(r,1.);", "gl_Position=uL*vec4(p+(r-p)*.35,1.);");

/* Büschelbild: vier Sorten, je Haar eine Bahn vom Ansatz zur Spitze. Rot Helligkeit, Grün Deckung, Blau Haarnummer, Alpha Neigung */
function fellbild() {
  const W = 1024, H = 512, c = typeof OffscreenCanvas === "undefined" ? Object.assign(document.createElement("canvas"), { width: W, height: H }) : new OffscreenCanvas(W, H), x = c.getContext("2d", { willReadFrequently: true }); let s = 77; const z = () => (s = s * 16807 % 2147483647) / 2147483647, bild = new Uint8ClampedArray(W * H * 4);
  /* zweimal zeichnen: einmal Farbe je Haar, einmal Deckung, sonst mischt die Leinwand den Alphawert ein */
  const haare = []; for (let k = 0; k < 4; k++) { const n = 58 + k * 5, bueschel = [...Array(7)].map(() => [z() * .8 - .4, .80 + z() * .18]); for (let i = 0; i < n; i++) { const b = (i + z()) / n * 2 - 1, B = bueschel[floor(z() * 7)], zug = .10 + z() * .38, sp = b * (1 - zug) * .85 + B[0] * zug + (z() - .5) * .12, L = min(.985, (.42 + .60 * pow(z(), .8)) * (1 - .30 * b * b)); haare.push({ k, b: b * .86, sp, L, w: 4.2 + z() * 4, h: z(), r: z(), g: z(), krumm: (z() - .5) * .25 }); } } haare.sort((a, b) => a.h - b.h);
  const mal = (farbe, breiter) => { x.globalCompositeOperation = "source-over"; x.fillStyle = "#000"; x.fillRect(0, 0, W, H); for (const h of haare) { x.save(); x.beginPath(); x.rect(h.k * 256, 0, 256, H); x.clip(); x.fillStyle = farbe(h); x.beginPath(); const P = []; for (let i = 0; i <= 14; i++) { const t = i / 14, y = t * h.L, xx = (h.b + (h.sp - h.b) * t * t + h.krumm * t * (1 - t)) * 120 + 128 + h.k * 256, w = (h.w * breiter) * (1 - pow(t, 2.4) * .92) * .5; P.push([xx, y * H, w]); } P.forEach(([a, b, w], i) => i ? x.lineTo(a - w, b) : x.moveTo(a - w, b)); for (const [a, b, w] of P.reverse()) x.lineTo(a + w, b); x.fill(); x.restore(); } return x.getImageData(0, 0, W, H).data; };
  const A = mal(h => `rgb(${70 + h.h * 185 | 0},${h.r * 255 | 0},${h.g * 255 | 0})`, 1.5), D = mal(() => "#fff", 1); for (let i = 0; i < W * H; i++) { bild[i * 4] = A[i * 4] || 60; bild[i * 4 + 1] = D[i * 4]; bild[i * 4 + 2] = A[i * 4 + 1]; bild[i * 4 + 3] = A[i * 4 + 2]; } return { W, H, bild };
}
let vorrat = null;
function bild(gl, bin, wahl = {}) {
  const dv = new DataView(bin), by = new Uint8Array(bin), nJ = dv.getUint32(0, true), art = JSON.parse(new TextDecoder().decode(by.subarray(4, 4 + nJ))), { nV, nD, nB } = art, oV = 4 + nJ, oB = oV + nV * 28, oD = oB + nB * 36;
  const prog = (a, b) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, a], [gl.FRAGMENT_SHADER, b]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); const u = {}; for (let i = 0, k = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < k; i++) { const x = gl.getActiveUniform(p, i).name; u[x.replace("[0]", "")] = gl.getUniformLocation(p, x); } return { p, u }; };
  const P = { haut: prog(V_HAUT, F_HAUT), tief: prog(V_HAUT, F_TIEF), fell: prog(V_FELL, F_FELL), ftief: prog(V_FTIEF, F_TIEF), auge: prog(V_AUGE, F_AUGE), haar: prog(V_HAAR, F_HAAR) };
  const buf = (d, z = gl.ARRAY_BUFFER) => { const b = gl.createBuffer(); gl.bindBuffer(z, b); gl.bufferData(z, d, gl.STATIC_DRAW); return b; }, at = (i, n, t, norm, st, o, div = 0) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, t, norm, st, o); gl.vertexAttribDivisor(i, div); }, ati = (i, n, t, st, o, div = 0) => { gl.enableVertexAttribArray(i); gl.vertexAttribIPointer(i, n, t, st, o); gl.vertexAttribDivisor(i, div); }, vao = () => { const o = gl.createVertexArray(); gl.bindVertexArray(o); return o; };
  const vH = vao(); buf(by.subarray(oV, oB)); at(0, 4, gl.SHORT, true, 28, 0); at(1, 4, gl.BYTE, true, 28, 8); at(2, 4, gl.BYTE, true, 28, 12); at(3, 4, gl.UNSIGNED_BYTE, true, 28, 16); ati(4, 4, gl.UNSIGNED_BYTE, 28, 20); at(5, 4, gl.UNSIGNED_BYTE, true, 28, 24); buf(new Uint32Array(bin.slice(oD, oD + nD * 4)), gl.ELEMENT_ARRAY_BUFFER);
  /* Büschel: zwei Felder breit, vier lang */
  const vF = vao(), GP = [], GD = [], nx = 2, ny = 4; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) GP.push(i / nx * 2 - 1, j / ny); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i; GD.push(a, a + 1, a + nx + 1, a + 1, a + nx + 2, a + nx + 1); } buf(new Float32Array(GP)); at(0, 2, gl.FLOAT, false, 0, 0); buf(new Uint16Array(GD), gl.ELEMENT_ARRAY_BUFFER); buf(by.subarray(oB, oD));
  at(1, 4, gl.SHORT, true, 36, 0, 1); at(2, 4, gl.BYTE, true, 36, 8, 1); at(3, 4, gl.BYTE, true, 36, 12, 1); at(4, 4, gl.UNSIGNED_BYTE, true, 36, 16, 1); at(5, 4, gl.UNSIGNED_BYTE, true, 36, 20, 1); ati(6, 4, gl.UNSIGNED_BYTE, 36, 24, 1); at(7, 4, gl.UNSIGNED_BYTE, true, 36, 28, 1); at(8, 4, gl.UNSIGNED_BYTE, true, 36, 32, 1);
  const vA = vao(), KP = [], KD = [], n = 24; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const a = PI * j / n * .62, b = 2 * PI * i / n; KP.push(sin(a) * cos(b), sin(a) * sin(b), cos(a)); } for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; KD.push(a, a + n + 1, a + 1, a + 1, a + n + 1, a + n + 2); } buf(new Float32Array(KP)); at(0, 3, gl.FLOAT, false, 0, 0); buf(new Uint16Array(KD), gl.ELEMENT_ARRAY_BUFFER);
  /* Schnurrhaare: gebogene Bänder, immer zur Kamera gedreht */
  const vS = vao(), SP = [], SD = []; for (const [o, r, L] of art.schnurr) { const d = v.e(r), N = 7, ab = SP.length / 8; let p = o, t = d; for (let i = 0; i <= N; i++) { for (const s of [1, -1]) SP.push(...p, i / N, ...t, s); t = v.e(v.p(t, [-.10, -.055, 0])); p = v.p(p, t, L / N); if (i < N) { const a = ab + i * 2; SD.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } } if (SP.length) { buf(new Float32Array(SP)); at(0, 4, gl.FLOAT, false, 32, 0); at(1, 4, gl.FLOAT, false, 32, 16); buf(new Uint16Array(SD), gl.ELEMENT_ARRAY_BUFFER); } gl.bindVertexArray(null);
  vorrat = vorrat || fellbild(); const tF = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tF); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, vorrat.W, vorrat.H, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(vorrat.bild.buffer)); gl.generateMipmap(gl.TEXTURE_2D); for (const [k, w] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, w); const an = gl.getExtension("EXT_texture_filter_anisotropic"); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4);
  const SG = wahl.schatten || 1024, tS = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tS); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, SG, SG, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null); for (const [k, w] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, w);
  const fS = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fS); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tS, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  const lin = c => c.map(x => pow(x / 255, 2.2)), AU = art.auge, AUGEN = [1, -1].map(s => { const z = [AU.n[0], AU.n[1], AU.n[2] * s], x = v.e(v.p([1, 0, 0], z, -z[0])); let y = v.x(z, x); if (y[1] < 0) y = v.m(y, -1); return { m: [AU.m[0], AU.m[1], AU.m[2] * s], x, y, z }; });
  const B = { art, geruest: S.geruest(art.gelenke), sonne: v.e([.35, .80, .62]), sf: [1.75, 1.66, 1.52], himmel: [.43, .46, .50], grund: [.15, .14, .11], hell: .84, dichte: 1, tS, Dreiecke: 0 };
  B.zeichne = (h, kam, ziel = {}) => {
    const G = B.geruest.rechne(h), mitte = B.geruest.punkt(G, "lende", art.mitte), uL = M.mal(M.flach(art.radius, 5, 260), M.blick(v.p(mitte, B.sonne, 130), mitte)); B.letzte = G; B.uL = uL; let tri = 0;
    const setze = E => { gl.useProgram(E.p); const u = E.u; if (u.uB) gl.uniform4fv(u.uB, G.mat); if (u.uK) gl.uniform4fv(u.uK, G.mat.subarray(48, 60)); gl.uniform1f(u.uMass, art.mass); gl.uniformMatrix4fv(u.uV, false, kam.V); gl.uniformMatrix4fv(u.uL, false, uL); gl.uniform3fv(u.uAuge, kam.auge); gl.uniform3fv(u.uSonne, B.sonne); gl.uniform3fv(u.uSF, B.sf); gl.uniform3fv(u.uHimmel, B.himmel); gl.uniform3fv(u.uBoden, B.grund); gl.uniform1f(u.uAlles, B.hell); gl.uniform1i(u.uF, 0); gl.uniform1i(u.uSch, 1); gl.uniform1f(u.uAtem, h.atem); gl.uniform1f(u.uStraub, h.straub); gl.uniform3fv(u.uWind, h.wind); gl.uniform1f(u.uBreit, 1 / sqrt(B.dichte)); return u; }, zahl = floor(nB * B.dichte);
    const netz = () => { gl.bindVertexArray(vH); gl.drawElements(gl.TRIANGLES, nD, gl.UNSIGNED_INT, 0); tri += nD / 3; }, fell = n => { gl.bindVertexArray(vF); gl.drawElementsInstanced(gl.TRIANGLES, GD.length, gl.UNSIGNED_SHORT, 0, n); tri += n * GD.length / 3; };
    gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.CULL_FACE); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, null); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tF);
    const sci = gl.isEnabled(gl.SCISSOR_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, fS); gl.viewport(0, 0, SG, SG); gl.disable(gl.SCISSOR_TEST); gl.clear(gl.DEPTH_BUFFER_BIT); let u = setze(P.tief); gl.uniform1f(u.uTief, 1); netz(); setze(P.ftief); fell(floor(zahl * .5));
    gl.bindFramebuffer(gl.FRAMEBUFFER, ziel.fb || null); gl.viewport(ziel.x || 0, ziel.y || 0, ziel.w || gl.drawingBufferWidth, ziel.h || gl.drawingBufferHeight); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tS); gl.activeTexture(gl.TEXTURE0);
    if (sci) gl.enable(gl.SCISSOR_TEST); if (ziel.vorher) ziel.vorher(uL, tS); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.CULL_FACE); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tS); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tF);
    u = setze(P.haut); gl.uniform1f(u.uTief, 0); gl.uniform3fv(u.uMitte, art.gelenke.kopf); netz();
    u = setze(P.auge); gl.uniform1f(u.uR, AU.r); gl.uniform3fv(u.uIris, lin(AU.iris)); gl.uniform3fv(u.uUm, lin(AU.um)); gl.uniform3fv(u.uRing, lin(AU.ring)); gl.bindVertexArray(vA); AUGEN.forEach((A, i) => { gl.uniform3fv(u.uM, A.m); gl.uniform3fv(u.uX, A.x); gl.uniform3fv(u.uY, A.y); gl.uniform3fv(u.uZ, A.z); gl.uniform4f(u.uLid, h.lid, h.blick[0] * (i ? 1 : -1) * -1, h.blick[1], art.auge.pupille || .40); gl.drawElements(gl.TRIANGLES, KD.length, gl.UNSIGNED_SHORT, 0); });
    gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.enable(gl.BLEND); if (ziel.klar) gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); else gl.blendFuncSeparate(gl.ONE, gl.ZERO, gl.ONE, gl.ONE); setze(P.fell); fell(zahl); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
    if (SD.length) { gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); u = setze(P.haar); gl.uniform3fv(u.uHx, [0, h.nase * 3, 0]); gl.bindVertexArray(vS); gl.drawElements(gl.TRIANGLES, SD.length, gl.UNSIGNED_SHORT, 0); gl.depthMask(true); } gl.disable(gl.BLEND); gl.bindVertexArray(null); B.Dreiecke = tri; return G;
  };
  return B;
}
Object.assign(S, { bild });
})();

/* Lurche in 3D, Teil 2: Zeichnen. Geschlossene, feuchte Haut mit scharfen Mustern, durchscheinende Säume und Schwimmhäute, Augen mit Lid.
     const B = Lurch3D.bild(gl, bin); B.zeichne(haltung, { V, auge }, { fb, x, y, w, h, vorher(uL, tS) })
   B.nass = 1: unter Wasser (Lichtnetze, kein harter Glanz, Trübung). Licht steht in B.sonne, sf, himmel, grund, hell */
(() => {
"use strict";
const L3 = Lurch3D, { v, M } = Saeuger3D, { NR } = L3, { sin, cos, PI, pow, max } = Math, N = L3.NAMEN.length;
const RAUSCH = `float h3(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n3(vec3 p){vec3 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
/* Gemeinsames Licht für Tier und Bühne */
const LICHT = `uniform vec3 uSonne,uSF,uHimmel,uBoden,uAuge,uTruebe;
#ifndef LEICHT
uniform highp sampler2DShadow uSch;
#endif
uniform float uAlles,uNassW,uZeit,uPegel,uEinheit;
${RAUSCH}
vec3 lin(vec3 c){return c*c*(c*.305306+.682171)+c*.0125229;}

#ifdef LEICHT
float schat(vec3 s,float w){return 1.;}
#else
float schat(vec3 s,float w){if(any(lessThan(s.xy,vec2(.002)))||any(greaterThan(s.xy,vec2(.998))))return 1.;float r=0.,a=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*6.283;mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a));for(int i=0;i<7;i++){float f=float(i),k=sqrt((f+.5)/7.);r+=texture(uSch,vec3(s.xy+m*vec2(cos(f*2.4),sin(f*2.4))*k*w,s.z));}return r/7.;}
#endif
/* Umgebung, die sich in der nassen Haut spiegelt: heller Himmel mit Blätterdach, dunkler Boden; unter Wasser ein helles Fenster nach oben */
vec3 umwelt(vec3 r){float o=r.y*.5+.5;if(uNassW>.5){return mix(uTruebe*.55,uHimmel*1.6,smoothstep(.62,.95,r.y+.15*(n3(r*5.+uZeit*.6)-.5)));}float laub=n3(r*2.3+7.);vec3 h=uHimmel*mix(.35,1.9,smoothstep(.30,.80,laub+.25*r.y));return mix(uBoden*.55,h,smoothstep(-.12,.28,r.y));}
vec3 um(vec3 n){return mix(uBoden,uHimmel,n.y*.5+.5);}
/* Lichtnetze auf dem Grund */

#ifdef LEICHT
float netz(vec3 p){return 1.;}vec3 dunst(vec3 c,vec3 p){return c;}
#else
float netz(vec3 p){if(uNassW<.5)return 1.;vec2 q=(p.xz+uSonne.xz/uSonne.y*(uPegel-p.y))*.42/uEinheit;float t=uZeit*.55,a=1.;for(int i=0;i<3;i++){float f=float(i);vec2 w=q*(1.+f*.55)+vec2(t*.6+f*3.1,-t*.45+f*1.7);w+=.55*vec2(sin(w.y*1.7+t),cos(w.x*1.5-t*1.2));float k=n3(vec3(w,f*4.+t*.35));a=min(a,abs(k-.5)*2.);}return .55+1.9*pow(1.-a,9.)*1.6;}
#endif
vec3 ton(vec3 c){c=max(vec3(0),c*uAlles);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.94);float m=max(c.r,max(c.g,c.b));c*=(1.-exp(-m*1.15))/max(m,1e-4);c=pow(clamp(c,0.,1.),vec3(1./2.2));return mix(c,c*c*(3.-2.*c),.45);}

#ifndef LEICHT
vec3 dunst(vec3 c,vec3 p){if(uNassW<.5)return c;float d=distance(uAuge,p)/uEinheit;return mix(c*exp(-d*vec3(.0060,.0022,.0028)),uTruebe,1.-exp(-d*.0085));}
#endif
`;
const V_HAUT = `#version 300 es
precision highp float;precision highp int;layout(location=0)in vec4 iP;layout(location=1)in vec4 iN;layout(location=2)in vec4 iA;layout(location=3)in vec4 iB;layout(location=4)in vec4 iC;layout(location=5)in vec2 iF;layout(location=6)in uvec4 iK;layout(location=7)in vec4 iW;layout(location=8)in vec4 iX;
uniform vec4 uB[${N * 3}];uniform float uMass,uFeld,uTief,uZeit,uFlatter;uniform mat4 uV,uL;out vec3 vP,vN,vO,vS;out vec4 vA,vB,vC,vM;out vec2 vF;flat out float vArt;
void main(){vec3 p=iP.xyz*uMass,n=normalize(iN.xyz);vO=p;vArt=floor(iX.z*255.+.5);if(vArt>.5&&vArt<2.5){float f=vArt<1.5?1.-iP.w:.0;p+=n*sin(p.x*2.3+uZeit*2.6)*.035*f*uFlatter;}vec4 X=vec4(0),Y=X,Z=X;for(int i=0;i<4;i++){int k=int(iK[i])*3;X+=uB[k]*iW[i];Y+=uB[k+1]*iW[i];Z+=uB[k+2]*iW[i];}vec4 q=vec4(p,1);p=vec3(dot(X,q),dot(Y,q),dot(Z,q));n=normalize(vec3(dot(X.xyz,n),dot(Y.xyz,n),dot(Z.xyz,n)));
vP=p;vN=n;vA=iA;vB=iB;vC=iC;vF=iF*uFeld;vM=vec4(iX.xy,iN.w,iP.w);vec4 s=uL*vec4(p+n*uMass*.004,1);vS=s.xyz*.5+.5;vS.z-=.0012;gl_Position=(uTief>.5?uL:uV)*vec4(p,1);}`;
const F_HAUT = `#version 300 es
precision highp float;in vec3 vP,vN,vO,vS;in vec4 vA,vB,vC,vM;in vec2 vF;flat in float vArt;out vec4 o;uniform float uKorn,uRufen;${LICHT}
float kante(float f,float w){float d=fwidth(f)*.7+w+1e-4;return smoothstep(-d,d,f);}
void main(){vec3 N=normalize(vN),V=normalize(uAuge-vP);if(dot(N,V)<0.)N=-N;float ao=vA.a,gl=vB.a,li=vC.a;
  vec3 c=mix(vA.rgb,vB.rgb,kante(vF.x,vM.x));c=mix(c,vC.rgb,kante(vF.y,vM.y));c=lin(c);
  
#ifdef LEICHT
vec3 Nk=N;
#else
/* Körnung der Haut: kleine Drüsen als Buckel */vec3 q=vO*uKorn;float e=.12;float h0=n3(q)*.65+n3(q*2.3)*.35;vec3 g=vec3(n3(q+vec3(e,0,0))*.65+n3((q+vec3(e,0,0))*2.3)*.35,n3(q+vec3(0,e,0))*.65+n3((q+vec3(0,e,0))*2.3)*.35,n3(q+vec3(0,0,e))*.65+n3((q+vec3(0,0,e))*2.3)*.35)-h0;float nah=1./(1.+2.5*max(fwidth(q.x),max(fwidth(q.y),fwidth(q.z))));vec3 Nk=normalize(N-g/e*.16*vM.z*nah);c*=mix(1.,.82+.36*h0,vM.z*nah);
#endif

  float nl=dot(Nk,uSonne),s=schat(vS,.0035)*mix(smoothstep(-.42,.02,dot(N,uSonne))*smoothstep(.22,.60,ao),1.,step(.85,li));vec3 w=li*vec3(.62,.36,.26);vec3 di=clamp((nl+w)/(1.+w),0.,1.);float net=netz(vP);vec3 sun=uSF*net*mix(s,1.,.05);
  vec3 L=sun*di+um(Nk)*mix(.30,1.,ao)+vec3(.30,.30,.28)*uHimmel.g*(.25+.75*max(0.,dot(N,V)))*mix(.5,1.,ao);
  /* Licht, das von hinten durch dünne Haut fällt */L+=uSF*net*li*pow(clamp(dot(-V,uSonne)*.5+.5,0.,1.),2.)*(1.-abs(dot(N,V)))*.55*mix(.3,1.,s);
  vec3 H=normalize(uSonne+V),R=reflect(-V,normalize(mix(N,Nk,.45)));float nh=max(0.,dot(Nk,H)),nv=max(0.,dot(N,V)),fr=.035+.965*pow(1.-nv,5.);float na=mix(1.,.30,uNassW);
  vec3 sp=sun*step(0.,nl)*(pow(nh,150.)*2.0+pow(nh,26.)*.22)*gl*na+umwelt(R)*fr*gl*mix(.25,1.,ao)*mix(1.,.45,uNassW)*1.15;
  float a=1.;if(vArt>.5&&vArt<1.5){a=vM.w;a=mix(a,min(1.,a*1.5),1.-nv);L=mix(L,L+uSF*net*.35*s,.6);}
  if(vArt>3.5){/* Gallerte */float g=mix(.05,.50,pow(1.-nv,2.4));vec3 k=c*(um(N)*.8+sun*.35)+umwelt(R)*fr*1.2;float gz=pow(nh,90.)*1.6;o=vec4(ton(dunst(k+sun*gz,vP)),min(1.,g+gz));return;}
  if(vArt>2.5){a=mix(.66,.98,pow(1.-nv,1.5))*step(.05,uRufen);if(a<.02)discard;}
  o=vec4(ton(dunst(c*L+sp,vP)),a);}`;
const F_TIEF = `#version 300 es
precision highp float;out vec4 o;void main(){o=vec4(1);}`;
const V_AUGE = `#version 300 es
precision highp float;layout(location=0)in vec3 a;uniform vec4 uK[3];uniform vec3 uM,uX,uY,uZ;uniform float uR,uTief;uniform mat4 uV,uL;out vec3 l,vP,vN,vS;void main(){l=a;vec4 q=vec4(uM+(uX*a.x+uY*a.y+uZ*a.z)*uR,1);vec3 n=uX*a.x+uY*a.y+uZ*a.z;vP=vec3(dot(uK[0],q),dot(uK[1],q),dot(uK[2],q));vN=vec3(dot(uK[0].xyz,n),dot(uK[1].xyz,n),dot(uK[2].xyz,n));vec4 s=uL*vec4(vP+vN*uR*.4,1);vS=s.xyz*.5+.5;vS.z-=.003;gl_Position=(uTief>.5?uL:uV)*vec4(vP,1);}`;
/* l: x nach vorn, y nach oben, z nach außen. uAu: x Pupillenform (0 rund, 1 liegendes Oval), y Größe der Iris, z Lid (0 offen), w Strich quer durchs Auge */
const F_AUGE = `#version 300 es
precision highp float;in vec3 l,vP,vN,vS;out vec4 o;uniform vec3 uIris,uIris2,uRand,uLidF;uniform vec4 uAu;uniform vec2 uBlick;${LICHT}
void main(){vec3 N=normalize(vN),V=normalize(uAuge-vP);float s=schat(vS,.004),net=netz(vP);vec2 g=(l.xy-uBlick*.22)/uAu.y;float r=length(g),w=atan(g.y,g.x);
  float oval=length(g*mix(vec2(2.1),vec2(1.45,2.9),uAu.x)),pu=smoothstep(.98,1.08,oval);float ad=n3(vec3(g*9.,3.))*.5+n3(vec3(g*vec2(24.,20.),1.))*.5;
  vec3 gold=mix(uIris,uIris2,smoothstep(.35,.7,ad)*.85);gold=mix(gold,uIris*1.35+.02,smoothstep(1.35,1.12,oval)*(1.-uAu.w*.3));gold*=mix(1.,.28,uAu.w*smoothstep(.34,.10,abs(g.y+.02)));vec3 c=gold*pu;c=mix(c,uRand,smoothstep(.90,1.04,r));
  float nl=dot(N,uSonne);vec3 li=uSF*net*(clamp(nl,0.,1.)*.8+.12)*mix(s,1.,.15)+um(N)*.9+uHimmel*.25;vec3 e=c*li;vec3 R=reflect(-V,N);float nv=max(0.,dot(N,V)),fr=.045+.955*pow(1.-nv,5.);e+=umwelt(R)*fr;
  vec3 re=normalize(cross(vec3(0,1,0),V)),gz=normalize(V*1.1+uSonne*.75);float gk=dot(N,gz);e+=vec3(1.,.98,.94)*mix(1.7,.8,uNassW)*smoothstep(.972,.985,gk);e+=uHimmel*.25*smoothstep(.86,.95,dot(N,normalize(V+vec3(0,.7,0)-re*.4)));
  /* Lid: unten schiebt sich eine Haut hoch */float lz=mix(-1.2,1.05,uAu.z),d=smoothstep(-.03,.03,l.y-lz);float ob=smoothstep(.80,.88,l.y+.12*abs(l.x));vec3 h=uLidF*(uSF*net*clamp(nl*.8+.2,0.,1.)*s+um(N)+uHimmel*.2)+umwelt(R)*fr*.7;e=mix(h,e,d*(1.-ob));e*=mix(.45,1.,smoothstep(-1.,-.25,l.y+.25));
  o=vec4(ton(dunst(e,vP)),1);}`;
const prog = (gl, a, b) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, a], [gl.FRAGMENT_SHADER, b]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); const u = {}; for (let i = 0, k = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < k; i++) { const x = gl.getActiveUniform(p, i).name; u[x.replace("[0]", "")] = gl.getUniformLocation(p, x); } return { p, u }; };
/* Leichte Fassung (Startseite): ohne Schattenkarte, Hautbuckel, Lichtnetz und Dunst */ const leicht = s => s.replace("#version 300 es\n", "#version 300 es\n#define LEICHT\n"), leichteQuellen = () => ({ haut: [leicht(V_HAUT), leicht(F_HAUT)], auge: [leicht(V_AUGE), leicht(F_AUGE)] });
const vorab = gl => ({ haut: prog(gl, V_HAUT, F_HAUT), tief: prog(gl, V_HAUT, F_TIEF), auge: prog(gl, V_AUGE, F_AUGE), augentief: prog(gl, V_AUGE, F_TIEF) });
/* Licht und Wasser für Tier oder Bühne setzen */
function licht(gl, u, B, uL, kam) { gl.uniform3fv(u.uSonne, B.sonne); gl.uniform3fv(u.uSF, B.sf); gl.uniform3fv(u.uHimmel, B.himmel); gl.uniform3fv(u.uBoden, B.grund); gl.uniform3fv(u.uAuge, kam.auge); gl.uniform3fv(u.uTruebe, B.truebe); gl.uniform1f(u.uAlles, B.hell); gl.uniform1f(u.uNassW, B.nass); gl.uniform1f(u.uZeit, B.zeit); gl.uniform1f(u.uPegel, B.pegel); gl.uniform1f(u.uEinheit, B.einheit); gl.uniform1i(u.uSch, 1); if (uL) gl.uniformMatrix4fv(u.uL, false, uL); gl.uniformMatrix4fv(u.uV, false, kam.V); }
function bild(gl, bin, wahl = {}) {
  const dv = new DataView(bin), by = new Uint8Array(bin), nJ = dv.getUint32(0, true), art = JSON.parse(new TextDecoder().decode(by.subarray(4, 4 + nJ))), oV = 4 + nJ, oD = oV + art.nV * 40, P = wahl.progs || vorab(gl), puffer = [];
  const buf = (d, z = gl.ARRAY_BUFFER) => { const b = gl.createBuffer(); puffer.push(b); gl.bindBuffer(z, b); gl.bufferData(z, d, gl.STATIC_DRAW); return b; }, vao = () => { const o = gl.createVertexArray(); gl.bindVertexArray(o); return o; }, at = (i, n, t, st, o) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, t, true, st, o); };
  const vH = vao(); buf(by.subarray(oV, oD)); at(0, 4, gl.SHORT, 40, 0); at(1, 4, gl.BYTE, 40, 8); at(2, 4, gl.UNSIGNED_BYTE, 40, 12); at(3, 4, gl.UNSIGNED_BYTE, 40, 16); at(4, 4, gl.UNSIGNED_BYTE, 40, 20); at(5, 2, gl.SHORT, 40, 24); gl.enableVertexAttribArray(6); gl.vertexAttribIPointer(6, 4, gl.UNSIGNED_BYTE, 40, 28); at(7, 4, gl.UNSIGNED_BYTE, 40, 32); at(8, 4, gl.UNSIGNED_BYTE, 40, 36); const EZ = art.i16 ? 2 : 4, ET = art.i16 ? gl.UNSIGNED_SHORT : gl.UNSIGNED_INT; buf(by.subarray(oD, oD + art.nD * EZ), gl.ELEMENT_ARRAY_BUFFER);
  const vA = vao(), KP = [], KD = [], n = wahl.leicht ? 12 : 28; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const a = PI * j / n, b = 2 * PI * i / n; KP.push(sin(a) * cos(b), sin(a) * sin(b), cos(a)); } for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; KD.push(a, a + n + 1, a + 1, a + 1, a + n + 1, a + n + 2); } buf(new Float32Array(KP)); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0); buf(new Uint16Array(KD), gl.ELEMENT_ARRAY_BUFFER); gl.bindVertexArray(null);
  const SG = wahl.leicht ? 0 : wahl.schatten || 1024, tS = SG && gl.createTexture(), fS = SG && gl.createFramebuffer(); if (SG) { gl.bindTexture(gl.TEXTURE_2D, tS); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, SG, SG, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null); for (const [k, w] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, w);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fS); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tS, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
  const sl = c => c.map(x => pow(x / 255, 2.2)), AU = art.auge, AUGEN = AU.r ? [1, -1].map(s => { const z = [AU.n[0], AU.n[1], AU.n[2] * s], x = v.e(v.p([1, 0, 0], z, -z[0])); let y = v.x(z, x); if (y[1] < 0) y = v.m(y, -1); return { m: [AU.m[0], AU.m[1], AU.m[2] * s], x, y, z }; }) : [], ax = art.gelenke.achse;
  const B = { art, geruest: L3.geruest(art), sonne: v.e([.42, .86, .50]), sf: [1.85, 1.72, 1.50], himmel: [.46, .52, .56], grund: [.13, .13, .08], truebe: [.07, .13, .10], hell: .92, nass: 0, pegel: 20, zeit: 0, einheit: 1, tS, radius: (ax[13][0] - ax[0][0]) * .62 + 1 };
  B.zeichne = (h, kam, ziel = {}) => {
    const G = B.geruest.rechne(h), m = B.letzte = G, mitte = v.mi(G.P[NR.S4], G.P[NR.K], .55), r = B.radius, uL = B.uL = M.mal(M.flach(r, r * 7, r * 13), M.blick(v.p(mitte, B.sonne, r * 10), mitte));
    const haut = (E, tief) => { gl.useProgram(E.p); const u = E.u; gl.uniform4fv(u.uB, m.mat); gl.uniform1f(u.uMass, art.mass); gl.uniform1f(u.uFeld, art.FELD); gl.uniform1f(u.uTief, tief); gl.uniform1f(u.uFlatter, B.nass * (art.wesen?.flatter ?? 1)); if (tief) { gl.uniform1f(u.uZeit, B.zeit); gl.uniformMatrix4fv(u.uL, false, uL); gl.uniformMatrix4fv(u.uV, false, kam.V); } else { licht(gl, u, B, uL, kam); gl.uniform1f(u.uKorn, art.korn || 9); gl.uniform1f(u.uRufen, h.blase); } gl.bindVertexArray(vH); };
    const augen = (E, tief) => { if (!AUGEN.length) return; gl.useProgram(E.p); const u = E.u; if (tief) { gl.uniformMatrix4fv(u.uL, false, uL); gl.uniformMatrix4fv(u.uV, false, kam.V); } else { licht(gl, u, B, uL, kam); gl.uniform3fv(u.uIris, sl(AU.iris)); gl.uniform3fv(u.uIris2, sl(AU.iris2 || AU.iris)); gl.uniform3fv(u.uRand, sl(AU.rand)); gl.uniform3fv(u.uLidF, sl(AU.lid)); gl.uniform4f(u.uAu, AU.pupille === "oval" ? 1 : 0, AU.weite || .8, h.lid, AU.strich || 0); } gl.uniform1f(u.uTief, tief); gl.uniform1f(u.uR, AU.r); gl.uniform4fv(u.uK, m.mat.subarray(NR.K * 12, NR.K * 12 + 12)); gl.bindVertexArray(vA); AUGEN.forEach((A, i) => { gl.uniform3fv(u.uM, v.p(A.m, A.z, -AU.r * .55 * h.augenein)); gl.uniform3fv(u.uX, A.x); gl.uniform3fv(u.uY, A.y); gl.uniform3fv(u.uZ, A.z); if (u.uBlick) gl.uniform2f(u.uBlick, h.blick[0], h.blick[1]); gl.drawElements(gl.TRIANGLES, KD.length, gl.UNSIGNED_SHORT, 0); }); };
    gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.CULL_FACE); if (SG) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, null); const sci = gl.isEnabled(gl.SCISSOR_TEST); gl.disable(gl.SCISSOR_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, fS); gl.viewport(0, 0, SG, SG); gl.clear(gl.DEPTH_BUFFER_BIT); haut(P.tief, 1); gl.drawElements(gl.TRIANGLES, art.nD, ET, 0); augen(P.augentief, 1); if (ziel.mitschatten) ziel.mitschatten(uL);
    gl.bindFramebuffer(gl.FRAMEBUFFER, ziel.fb || null); gl.viewport(ziel.x || 0, ziel.y || 0, ziel.w || gl.drawingBufferWidth, ziel.h || gl.drawingBufferHeight); if (sci) gl.enable(gl.SCISSOR_TEST); gl.bindTexture(gl.TEXTURE_2D, tS); if (ziel.vorher) ziel.vorher(uL, tS); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tS); }
    haut(P.haut, 0); gl.drawElements(gl.TRIANGLES, art.nHaut, ET, 0); augen(P.auge, 0); if (ziel.danach) ziel.danach(uL, tS);
    /* Durchscheinendes zuletzt */ if (art.nD > art.nHaut) { haut(P.haut, 0); gl.enable(gl.BLEND); if (art.klar) gl.depthMask(false); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.drawElements(gl.TRIANGLES, art.nD - art.nHaut, ET, art.nHaut * EZ); gl.disable(gl.BLEND); gl.depthMask(true); } gl.bindVertexArray(null);
  };
  B.weg = () => { gl.deleteVertexArray(vH); gl.deleteVertexArray(vA); puffer.forEach(b => gl.deleteBuffer(b)); if (SG) { gl.deleteTexture(tS); gl.deleteFramebuffer(fS); } };
  return B;
}
Object.assign(L3, { bild, vorab, prog, LICHT, licht, leichteQuellen });
})();

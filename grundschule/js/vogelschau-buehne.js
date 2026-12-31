/* Bühne der Vogelschau (js/vogelschau.js): ein Vogel aus seinem 3D-Modell auf Ast, Wiese, Strand oder Wasser, davor eine unscharfe Landschaft.
     const b = VogelBuehne(leinwand, federbild)   wirft einen Fehler, wenn das Gerät kein WebGL 2 kann
     b.setze(bin, wo)   neuer Vogel · wo: { kulisse "wald" | "wiese" | "see" | "kueste" | "berge", platz "stamm" | "boden" | "wasser", flug }
     b.bild(dt)         ein Bild weiter, liefert true, solange sich viel bewegt (Flug, Kamerafahrt)
   Sparsam: Landschaft und Borke werden je einmal in ein kleines Bild gerechnet (panorama, borke), danach kostet jeder Bildpunkt davon nur einen Griff in dieses Bild.
   Was der vorige Vogel auf der Grafikkarte belegt hat, wird beim Wechsel frei, beim Schließen alles (b.weg). Der Vogel selbst steht in vogel3d.js, sein Verhalten in vogel3d-leben.js und vogel3d-gross.js. */
window.VogelBuehne = (c, federn) => {
"use strict";
const { M, v, auf, mi, klemm } = Vogel3D, gl = c.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true }); if (!gl) throw new Error("kein WebGL 2");
const PROGS = Vogel3D.vorab(gl), SORTEN = ["Buffer", "VertexArray", "Texture", "Framebuffer"], BR = 1024, HO = 256, UNTEN = -.45, OBEN = 1;
const KULISSEN = ["wald", "wiese", "see", "kueste", "berge"];

/* ---------- Zeichenprogramme ---------- */
const pr = (a, b) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, a], [gl.FRAGMENT_SHADER, b]]) { const h = gl.createShader(t); gl.shaderSource(h, "#version 300 es\nprecision highp float;precision highp int;\n" + s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); gl.deleteShader(h); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const x = gl.getActiveUniform(p, i).name; u[x] = gl.getUniformLocation(p, x); } return { p, u }; };
const RAU = `float hs(vec2 p){uvec2 u=uvec2(ivec2(p)+ivec2(32768));u=u*uvec2(1597334673u,3812015801u);uint n=(u.x^u.y)*1597334673u;return float(n>>8)/16777216.;}float n2(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return .5*n2(p)+.26*n2(p*2.1+7.3)+.15*n2(p*4.3+3.1)+.09*n2(p*8.7+1.7);}
vec3 ton(vec3 c){float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.86);float m=max(c.r,max(c.g,c.b));c*=(1.-exp(-m*1.15))/max(m,1e-4);c=pow(clamp(c,0.,1.),vec3(1./2.2));return mix(c,c*c*(3.-2.*c),.5);}`;
/* Blickrichtung → Ort im Rundbild. Die Naht liegt bei PI, textureLod umgeht dort den Sprung der Ableitung */
const PAN = `uniform sampler2D uP;vec3 pano(vec3 d){return textureLod(uP,vec2(atan(d.z,d.x)*.15915494+.5,(d.y-(${UNTEN.toFixed(2)}))/${(OBEN - UNTEN).toFixed(2)}),0.).rgb;}`;
const SCH = `uniform highp sampler2DShadow uS;uniform mat4 uL;uniform vec3 uSonne;float sch(vec3 p,vec3 n){vec3 s=(uL*vec4(p+n*.05,1.)).xyz*.5+.5;s.z-=.0012;if(s.z>=1.||any(lessThan(s.xy,vec2(.01)))||any(greaterThan(s.xy,vec2(.99))))return 1.;float r=0.;for(int i=0;i<6;i++){float f=float(i),k=sqrt((f+.5)/6.)*.010;r+=texture(uS,vec3(s.xy+vec2(cos(f*2.4),sin(f*2.4))*k,s.z));}return r/6.;}`;
const GANZ = "in vec2 a;out vec2 u;void main(){u=a;gl_Position=vec4(a,.9999,1.);}";

/* Rundbild: Landschaft, wie sie ein Teleobjektiv weit hinter dem Vogel sieht. Alles weich, Rauschen auf dem Kreis, damit es rundherum passt */
const malPano = art => pr(GANZ, `in vec2 u;out vec4 o;${RAU}
float kr(float w,float f,float s){return n2(vec2(cos(w),sin(w))*f+s+40.);}
float berg(float w,float f,float s){return .5*kr(w,f,s)+.27*kr(w,f*2.1,s+9.)+.15*kr(w,f*4.3,s+17.)+.08*kr(w,f*8.9,s+23.);}
vec3 lage(vec3 c,vec3 f,float h,float k,float b){return mix(c,f,smoothstep(k+b,k-b,h));}
vec3 himmel(float w,float h,vec3 a,vec3 b){vec3 c=mix(a,b,pow(clamp(h*1.25,0.,1.),.75));vec2 q=vec2(cos(w),sin(w))*(1.5+h);float wo=fb(q*1.7+vec2(3.,h*5.)+60.);return mix(c,vec3(.985,.98,.965),smoothstep(.48,.76,wo)*.55*smoothstep(-.02,.16,h));}
/* Lichtflecken der Blätter im Gegenlicht */
vec3 bokeh(vec3 c,float w,float h,float n,float s,vec3 f,float a){vec2 q=vec2((w*.15915494+.5)*n,h*n*.17+s),z=floor(q),g=q-z-.5;z.x=mod(z.x,n);vec2 v=vec2(hs(z+s),hs(z+31.+s))-.5;float r=.22+.18*hs(z+7.+s),e=length(g-v*.36);return c+f*smoothstep(r,r-.09,e)*step(.62,hs(z+3.+s))*a*(.4+.6*hs(z+51.+s));}
vec3 szene(float w,float h){vec3 c;
${{
  wald: `c=mix(vec3(.50,.58,.35),vec3(.80,.86,.68),smoothstep(-.16,.12,h+.10*(berg(w,9.,2.)-.5)));c=mix(c,vec3(.94,.95,.84),smoothstep(.02,.45,h)*.7);c=mix(c,vec3(.52,.64,.37),smoothstep(.44,.74,n2(vec2(cos(w),sin(w))*7.+vec2(7.,h*9.)+50.))*.55);c=mix(c,vec3(.97,.95,.78),smoothstep(.50,.82,n2(vec2(cos(w),sin(w))*6.+vec2(19.,h*7.)+50.))*.65);
float st=smoothstep(.56,.80,kr(w,30.,3.)),s2=smoothstep(.60,.82,kr(w,17.,31.));c=mix(c,vec3(.60,.61,.47),st*.45*smoothstep(-.16,.02,h));c=mix(c,vec3(.44,.43,.32),s2*.50*smoothstep(-.18,.0,h));
c=bokeh(c,w,h,70.,0.,vec3(.26,.27,.15),.55*smoothstep(-.06,.08,h));c=bokeh(c,w,h,112.,11.,vec3(.26,.28,.17),.45*smoothstep(-.08,.06,h));c=lage(c,mix(vec3(.46,.53,.28),vec3(.60,.65,.37),kr(w,12.,5.)),h,-.13+.05*berg(w,8.,8.),.08);`,
  wiese: `c=himmel(w,h,vec3(.93,.94,.90),vec3(.66,.79,.88));c=lage(c,vec3(.75,.81,.82),h,.045+.10*berg(w,2.6,1.),.016);c=lage(c,vec3(.62,.72,.64),h,.012+.075*berg(w,4.,6.),.014);c=lage(c,vec3(.47,.58,.42),h,-.012+.085*smoothstep(.42,.8,berg(w,11.,12.)),.016);c=lage(c,vec3(.70,.73,.45),h,-.012+.02*kr(w,3.,3.),.014);c=lage(c,mix(vec3(.55,.64,.33),vec3(.64,.67,.37),kr(w,7.,4.)),h,-.075,.05);`,
  see: `c=himmel(w,h,vec3(.95,.94,.89),vec3(.68,.80,.88));c=lage(c,vec3(.73,.80,.83),h,.05+.13*berg(w,2.4,4.),.018);c=lage(c,vec3(.56,.67,.63),h,.02+.085*berg(w,5.,9.),.014);c=lage(c,vec3(.42,.53,.42),h,.004+.085*smoothstep(.35,.85,berg(w,13.,2.)),.013);c=lage(c,vec3(.62,.66,.46),h,.004+.026*kr(w,34.,7.)*smoothstep(.45,.7,kr(w,2.,9.)),.010);`,
  kueste: `c=himmel(w,h,vec3(.95,.95,.92),vec3(.62,.78,.90));c=lage(c,mix(vec3(.60,.74,.79),vec3(.70,.81,.83),kr(w,5.,2.)),h,.0,.006);c=mix(c,vec3(.96,.97,.95),smoothstep(.62,.75,n2(vec2(cos(w),sin(w))*9.+vec2(3.,h*70.)+50.))*smoothstep(-.10,-.05,h)*step(h,.0)*.6);float du=-.035+.085*smoothstep(.5,.8,kr(w,1.8,5.))*berg(w,6.,3.);c=lage(c,mix(vec3(.82,.79,.66),vec3(.71,.73,.53),smoothstep(.35,.85,kr(w,9.,3.))*.7*smoothstep(-.05,.0,h)),h,du,.014);c=lage(c,vec3(.86,.81,.69),h,-.09,.04);`,
  berge: `c=himmel(w,h,vec3(.93,.94,.94),vec3(.55,.72,.87));float b1=-.045+.26*berg(w,5.,1.),b2=-.05+.17*berg(w,8.,7.);c=lage(c,mix(vec3(.72,.79,.86),vec3(.95,.96,.97),smoothstep(-.06,.0,h-b1)*smoothstep(.36,.56,berg(w,15.,4.)+h)),h,b1,.006);c=lage(c,mix(vec3(.57,.66,.72),vec3(.83,.87,.90),smoothstep(-.035,.0,h-b2)*smoothstep(.42,.62,kr(w,24.,h*9.))*.8),h,b2,.006);c=lage(c,vec3(.45,.56,.51),h,-.055+.10*berg(w,14.,14.),.009);c=lage(c,mix(vec3(.58,.65,.40),vec3(.67,.69,.47),kr(w,6.,2.)),h,-.055+.03*kr(w,4.,8.),.016);`
}[art]}return c;}
void main(){float w=u.x*3.14159265,h=mix(${UNTEN.toFixed(2)},${OBEN.toFixed(2)},u.y*.5+.5);vec3 c=szene(w,h);${art === "see" ? "if(h<0.)c=mix(szene(w,-h)*vec3(.80,.86,.86),vec3(.40,.53,.55),smoothstep(0.,.4,-h)*.7);" : ""}o=vec4(c,1.);}`);

/* Hintergrund: nur ein Griff ins Rundbild und etwas Korn gegen Farbstufen. Alpha 0, damit das Wasser weiß, wo der Vogel ist */
const pW = pr(GANZ, `in vec2 u;out vec4 o;uniform vec3 X,Y,F;uniform vec3 K;${RAU}${PAN}void main(){o=vec4(pano(normalize(F+X*u.x*K.x+Y*(u.y-K.z)*K.y))+(hs(gl_FragCoord.xy)-.5)*.010,0.);}`);

/* ---------- Bemooster Stamm ---------- */
const h2 = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; }, r2 = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = auf(0, 1, x - i), b = auf(0, 1, y - j); return mi(mi(h2(i, j), h2(i + 1, j), a), mi(h2(i, j + 1), h2(i + 1, j + 1), a), b); };
const R = 2.7, LX = 9, LW = Math.PI, rau0 = (x, w) => .16 * (r2(x * .45 + 9, w * 2.2) - .5) + .07 * (r2(x * 1.4, w * 6 + 5) - .5), /* rundherum ohne Naht */ rau = (x, w) => w > 2.14 ? mi(rau0(x, w), rau0(x, w - 2 * Math.PI), auf(2.14, Math.PI, w)) : rau0(x, w), aufStamm = (x, z) => { const w = Math.asin(klemm(z / R, -.95, .95)); return Math.sqrt(Math.max(.05, R * R - z * z)) - R + rau(x, w) - .05; };
/* Borke, Moos und Flechten einmal in ein Bild: rgb Farbe, a Höhe */
const malBorke = () => pr(GANZ, `in vec2 u;out vec4 o;${RAU}vec4 borke(vec2 q,float w){float ri=fb(vec2(q.x*.55,q.y*3.6)+63.),r2=fb(vec2(q.x*1.6,q.y*9.)+150.);vec3 c=mix(vec3(.060,.046,.034),vec3(.215,.175,.133),smoothstep(.30,.66,ri))*(.6+.75*r2);
float fl=smoothstep(.60,.72,fb(q*1.5+51.))*smoothstep(.40,.7,n2(q*6.+90.));c=mix(c,vec3(.27,.30,.22)*(.65+.6*n2(q*24.+400.)),fl*.35);float mo=smoothstep(.42,.60,fb(q*vec2(.55,.8)+71.)+.22*cos(w)-.05),mk=n2(q*13.+300.)*.5+n2(q*31.+600.)*.5;c=mix(c,mix(vec3(.040,.052,.012),mix(vec3(.120,.150,.036),vec3(.165,.150,.045),n2(q*1.7+30.)),mk),mo*.95);return vec4(sqrt(c),mix(ri*.8+r2*.2,.35+.5*mk,mo));}
void main(){vec2 q=u*vec2(${LX.toFixed(1)},${(LW * R).toFixed(3)});float w=u.y*3.14159265;o=mix(borke(q,w),borke(q-vec2(0.,${(2 * LW * R).toFixed(3)}),w),smoothstep(2.14,3.14159,w));}`);
const pS = pr(`in vec3 a;in vec3 b;in vec2 t;uniform mat4 V;out vec3 p,n;out vec2 q;void main(){p=a;n=b;q=t;gl_Position=V*vec4(a,1.);}`, `in vec3 p,n;in vec2 q;out vec4 o;uniform sampler2D uB;uniform vec4 F[2];${SCH}${RAU}
void main(){vec4 t=texture(uB,q);vec3 c=t.rgb*t.rgb,N=normalize(n);float hx=texture(uB,q+vec2(.0007,0.)).a-t.a,hy=texture(uB,q+vec2(0.,.0014)).a-t.a;N=normalize(N+vec3(-hx,0.,0.)*5.+vec3(0.,n.z,-n.y)*hy*3.);float s=sch(p,normalize(n)),di=clamp((dot(N,uSonne)+.1)/1.1,0.,1.),k=1.;for(int i=0;i<2;i++){vec3 d=p-F[i].xyz;k*=1.-.45*exp(-dot(d.xz,d.xz)*2.6)*F[i].w;}
o=vec4(ton(c*(vec3(1.75,1.66,1.52)*di*s+mix(vec3(.22,.22,.16),vec3(.66,.72,.68),N.y*.5+.5)*k)*1.15),1.);}`);
/* Halme: Moos auf dem Stamm und Gras auf der Wiese. i Ort und Länge, k Neigung, Farbton */
const pM = pr(`in vec2 a;in vec4 i,k;uniform mat4 V;uniform float T,G;uniform vec3 Q;out float h,z,w0;out vec3 p;void main(){vec3 N=G>0.?vec3(0,1,0):normalize(vec3(0.,i.y+${R.toFixed(2)},i.z));float m=G>0.?G:1.,dick=G>0.?.0042:.022;vec3 b=i.xyz*m;if(G>0.)b+=vec3(Q.x,0.,Q.z);vec3 d=normalize(N+vec3(k.x,0,k.y)*.8),s=normalize(cross(d,vec3(k.y+.2,.1,-k.x)));float L=i.w*m;
p=b+d*a.y*L+vec3(k.x,0.,k.y)*a.y*a.y*L*.6+s*a.x*(1.-a.y)*dick*m+vec3(sin(T*1.5+i.x*3.+i.z*2.)*.06*L*a.y*a.y,0,0);h=a.y;z=k.z;w0=G>0.?length(i.xz):0.;gl_Position=V*vec4(p,1.);}`, `in float h,z,w0;in vec3 p;out vec4 o;uniform vec3 D,E,J;${SCH}${RAU}void main(){float s=sch(p,vec3(0,1,0));vec3 c=mix(D,mix(E,J,z),h);o=vec4(ton(c*(vec3(1.75,1.66,1.52)*(.30+.55*h)*s+vec3(.56,.62,.55))),1.);}`);

/* ---------- Wiese, Strand, Wasser: eine Fläche, die nach hinten in die Landschaft übergeht ---------- */
const V_EBENE = `in vec3 a;uniform mat4 V;uniform vec3 Q;out vec3 p;void main(){p=a*400.+vec3(Q.x,0.,Q.z);gl_Position=V*vec4(p,1.);}`;
const pF = pr(V_EBENE, `in vec3 p;out vec4 o;uniform vec3 Q;uniform vec4 F[2];uniform float sand,G;${SCH}${RAU}
void main(){float d=length(p.xz-Q.xz)/G;vec2 q=p.xz/G*3.+500.;float s=sch(p,vec3(0,1,0)),k=1.;vec3 c;for(int i=0;i<2;i++){vec3 v=(p-F[i].xyz)/G*7.;k*=1.-.5*exp(-dot(v.xz,v.xz)*2.)*F[i].w;}
if(sand>.5){float g=n2(q*vec2(9.,26.)),r=fb(q*1.3);c=mix(vec3(.36,.29,.19),vec3(.50,.42,.29),g*.45+r*.6)*(.93+.14*n2(q*110.));}
else{float g=fb(q*2.2),g2=n2(q*vec2(26.,17.))*.6+n2(q*vec2(61.,40.))*.4;c=mix(vec3(.085,.115,.030),mix(vec3(.17,.215,.055),vec3(.26,.24,.09),smoothstep(.45,.75,fb(q*.9+5.))),g2*.6+g*.4);}
c*=vec3(1.75,1.66,1.52)*.85*s+vec3(.50,.55,.50)*k;float a=1.-smoothstep(1.3,5.2,d);o=vec4(ton(c),a);}`);
/* Wasser: spiegelt das Rundbild und den Vogel. Der Vogel steht dafür als Bild (uC) auf einer Scheibe quer zum Blick */
const pN = pr(V_EBENE, `in vec3 p;out vec4 o;uniform mat4 V;uniform vec3 A,Q;uniform float T,G,W;uniform sampler2D uC;${RAU}${PAN}
void main(){vec3 e=p-A,E=normalize(e);vec2 g=(p.xz-Q.xz)/G,q=p.xz/G*3.+500.;float d=length(g),nah=1./(1.+d*d*.35);
vec2 w1=q*vec2(.7,1.5)+vec2(T*.10,T*.05),w2=q*vec2(2.1,3.5)-vec2(T*.15,-T*.08);const float e1=.03;float h=n2(w1)+.32*n2(w2),hx=n2(w1+vec2(e1,0.))+.32*n2(w2+vec2(e1*3.,0.)),hy=n2(w1+vec2(0.,e1))+.32*n2(w2+vec2(0.,e1*3.));vec2 st=vec2(h-hx,h-hy)/e1*.020*nah;
float ri=cos(d*34.-T*3.2)*.030*exp(-abs(d-.62)*4.5)*W;st+=g/max(d,.01)*ri;vec3 N=normalize(vec3(st.x,1.,st.y)),r=reflect(E,N);r.y=abs(r.y);vec3 c=pano(r)*vec3(.93,.97,.97);
vec3 b=normalize(vec3(A.x-Q.x,0.,A.z-Q.z));float t=dot(Q-p,b)/min(-1e-3,dot(r,b));if(t>0.){vec4 k=V*vec4(p+r*t,1.);vec2 s=k.xy/k.w*.5+.5;if(all(greaterThan(s,vec2(.002)))&&all(lessThan(s,vec2(.998)))){vec4 m=texture(uC,s);c=mix(c,m.rgb*vec3(.86,.92,.92),m.a*.88);}}
float fr=.34+.66*pow(1.-clamp(-dot(E,N),0.,1.),2.2);vec3 tief=mix(vec3(.23,.36,.36),vec3(.36,.49,.50),smoothstep(0.,3.,d));c=mix(tief,c,fr);float a=1.-smoothstep(2.6,8.,d);o=vec4(c,a);}`);

/* ---------- Netze ---------- */
const vao = (p, P, D, l) => { const o = gl.createVertexArray(); gl.bindVertexArray(o); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, P, gl.STATIC_DRAW); const s = l.reduce((a, x) => a + x[1], 0) * 4; let w = 0; for (const [n, k] of l) { const i = gl.getAttribLocation(p.p, n); if (i >= 0) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, k, gl.FLOAT, false, s, w); } w += k * 4; } if (D) { gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, D, gl.STATIC_DRAW); } gl.bindVertexArray(null); return o; };
const ebene = p => vao(p, new Float32Array([-1, 0, -1, 1, 0, -1, -1, 0, 1, 1, 0, 1]), new Uint16Array([0, 2, 1, 1, 2, 3]), [["a", 3]]), voll = p => vao(p, new Float32Array([-1, -1, 3, -1, -1, 3]), null, [["a", 2]]), oW = voll(pW), oF = ebene(pF), oN = ebene(pN);
const halme = E => { const o = vao(pM, new Float32Array([-1, 0, 1, 0, -.7, .55, .7, .55, 0, 1]), new Uint16Array([0, 1, 2, 1, 3, 2, 2, 3, 4]), [["a", 2]]); gl.bindVertexArray(o); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(E), gl.STATIC_DRAW); for (const [n, w] of [["i", 0], ["k", 16]]) { const i = gl.getAttribLocation(pM.p, n); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, w); gl.vertexAttribDivisor(i, 1); } gl.bindVertexArray(null); return { o, n: E.length / 8 }; };
const zufall = s => () => (s = s * 16807 % 2147483647) / 2147483647;
/* Erst anlegen, wenn ein Vogel es braucht */
let stamm = null, wiese = null, kopie = null; const holeStamm = () => stamm ||= (() => {
  const P = [], D = [], nx = 300, nw = 64, L0 = 46, pk = (i, j) => { const x = -L0 + 2 * L0 * i / nx, w = -LW + 2 * LW * j / nw, r = R + rau(x, w) - .05; return [x, Math.cos(w) * r - R, Math.sin(w) * r]; };
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= nw; j++) { const a = v.p(pk(i + .5, j), pk(i - .5, j), -1), b = v.p(pk(i, j + .5), pk(i, j - .5), -1); P.push(...pk(i, j), ...v.e(v.x(b, a)), (-L0 + 2 * L0 * i / nx) / LX * .5 + .5, j / nw); } for (let i = 0; i < nx; i++) for (let j = 0; j < nw; j++) { const a = i * (nw + 1) + j; D.push(a, a + 1, a + nw + 1, a + 1, a + nw + 2, a + nw + 1); }
  const z = zufall(5), E = []; for (let i = 0; i < 9000 && E.length < 3600 * 8; i++) { const x = mi(-9, 9, z()), w = mi(-1.2, 1.2, z()), a = r2(x * .7 + 60, w * R * .9 + 40) * .65 + r2(x * 2.2 + 3, w * R * 2.2) * .35; if (a < .46 || Math.abs(w) < .20 && Math.abs(x) < 4 && z() < .72) continue; const r = R + rau(x, w) - .06; E.push(x, Math.cos(w) * r - R, Math.sin(w) * r, mi(.09, .24, z()) * auf(.42, .62, a) + .03, z() - .5, z() - .5, z(), 0); }
  return { o: vao(pS, new Float32Array(P), new Uint16Array(D), [["a", 3], ["b", 3], ["t", 2]]), n: D.length, m: halme(E), T: inBild(malBorke(), 2048, 1024, true) };
})();
/* Gras in Büscheln, zum Rand hin dünner, um die Füße herum niedrig */
const holeWiese = () => wiese ||= (() => { const z = zufall(77), E = []; for (let i = 0; i < 26000 && E.length < 7500 * 8; i++) { const r = 2.7 * Math.pow(z(), .62), w = z() * 6.2832, x = Math.cos(w) * r, y = Math.sin(w) * r, b = r2(x * 5 + 50, y * 5 + 50) * .6 + r2(x * 17 + 90, y * 17 + 20) * .4; if (b < .40 + .05 * r || z() < (r - 1.5) * .8) continue; E.push(x, 0, y, mi(.022, .062, z()) * auf(.3, .75, b) * mi(.55, 1.15, auf(.12, .55, r)), (z() - .5) * 1.3, (z() - .5) * 1.3, z() * z(), 0); } return halme(E); })();
/* Ein Programm einmal in ein neues Bild rechnen, danach ist es überflüssig */
function inBild(p, b, h, mip) {
  const t = gl.createTexture(), f = gl.createFramebuffer(), o = voll(p); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, mip ? 1 + Math.log2(b) : 1, gl.RGBA8, b, h); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, mip ? gl.MIRRORED_REPEAT : gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, mip ? gl.REPEAT : gl.CLAMP_TO_EDGE);
  gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.viewport(0, 0, b, h); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.useProgram(p.p); gl.bindVertexArray(o); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(null); gl.bindFramebuffer(gl.FRAMEBUFFER, null); if (mip) gl.generateMipmap(gl.TEXTURE_2D); gl.deleteFramebuffer(f); gl.deleteProgram(p.p); gl.activeTexture(gl.TEXTURE0); return t;
}
const panoramen = {}, panorama = k => panoramen[k] ||= inBild(malPano(k), BR, HO);
/* Das Bild des Vogels für die Spiegelung */
function kopieren(b, h) {
  gl.activeTexture(gl.TEXTURE3); if (!kopie || kopie.b !== b || kopie.h !== h) { if (kopie) gl.deleteTexture(kopie.t); kopie = { t: gl.createTexture(), b, h }; gl.bindTexture(gl.TEXTURE_2D, kopie.t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, b, h); for (const [n, w] of [["MIN_FILTER", "LINEAR"], ["MAG_FILTER", "LINEAR"], ["WRAP_S", "CLAMP_TO_EDGE"], ["WRAP_T", "CLAMP_TO_EDGE"]]) gl.texParameteri(gl.TEXTURE_2D, gl["TEXTURE_" + n], gl[w]); }
  gl.bindTexture(gl.TEXTURE_2D, kopie.t); gl.copyTexSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 0, 0, b, h);
}

/* ---------- Vogel einsetzen ---------- */
let B = null, L = null, belegt = [], oben = [0, 1, 0], wo = null, weit = 1, neu = true, sandig = false;
const K = { w: .32, e: .10, r: 40, zw: .32, ze: .10, zr: 40, m: [0, 3, 0], tempo: 1, oy: 0, umlauf: false };
const frei = () => { for (const [s, x] of belegt) gl["delete" + s](x); belegt = []; };
function setze(bin, ort) {
  const art = JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 4, new DataView(bin).getUint32(0, true)))), neuB = [], boden = ort.platz === "stamm" ? aufStamm : () => 0; for (const s of SORTEN) gl["create" + s] = () => { const x = WebGL2RenderingContext.prototype["create" + s].call(gl); neuB.push([s, x]); return x; };
  let B1; try { B1 = Vogel3D.bild(gl, bin, federn, { boden, progs: PROGS, schatten: 1024 }); } catch (e) { for (const [s, x] of neuB) gl["delete" + s](x); throw e; } finally { for (const s of SORTEN) delete gl["create" + s]; }
  frei(); belegt = neuB; B = B1; wo = ort; sandig = ort.kulisse === "kueste"; const a = B.art, saat = Date.now() % 9999 + 1, kl = ort.platz === "stamm" && a.wesen?.klettern || 0;
  /* Singvögel mit eigenem Modell hüpfen, laufen und klettern auch, ihr Platz wächst mit ihrem Maß (die kleinen Modelle des Baukastens sind rund 7 lang) */
  const eigen = art.greif3d && art.vh?.satz === "singvogel", k = eigen ? (art.box[0][1] - art.box[0][0]) / 7 : 1, spielraum = eigen ? { ast: ort.platz === "stamm", klettern: kl, raum: ort.platz === "stamm" ? { x: [-3 * k, 3 * k], z: [-.6, .6] } : { x: [-3.4 * k, 3.4 * k], z: [-2 * k, 2 * k] } } : {};
  if (ort.flug) a.wesen = { ...a.wesen, gewichte: { ...Object.fromEntries(Vogel3D.leben(1, { art: a, boden, ...spielraum }).taten.map(t => [t, 0])), fliegen: 1 } };
  L = Vogel3D.leben(saat, { art: a, boden, ...(art.gross ? { wasser: ort.platz === "wasser", ...(art.greif3d ? { ast: ort.platz === "stamm", ...spielraum } : {}) } : { raum: ort.platz === "stamm" ? { x: [-3, 3], z: [-.35, .35] } : { x: [-3.4, 3.4], z: [-2, 2] } }) });
  oben = kl ? [kl, 0, 0] : [0, 1, 0]; if (kl) B.sonne = v.e([kl * .55, .75, .62]); neu = true; panorama(ort.kulisse); if (ort.platz === "stamm") holeStamm(); else if (ort.platz === "boden" && !sandig) holeWiese(); return L;
}

/* ---------- Ein Bild ---------- */
const GRUEN = [[.030, .040, .010], [.13, .160, .038], [.24, .205, .070]], GRAS = [[.075, .100, .026], [.21, .270, .070], [.36, .33, .13]];
function bild(dt) {
  if (!B || !c.width) return false; if (K.umlauf) K.zw += dt * .45; const h = L.weiter(dt * K.tempo), W = c.width, H = c.height, a = W / H, X = B.art.gross && B.art.box, S = B.art.schwanz, F = B.art.fluegel || {}, nass = wo.platz === "wasser", hoch = K.hoch || .62;
  const f = 1 - Math.exp(-dt * 7), fm = neu ? 1 : 1 - Math.exp(-dt * (L.fliegt ? 18 : 3)); K.w += (K.zw - K.w) * f; K.e += (K.ze - K.e) * f; K.r += (K.zr - K.r) * f;
  const unten = X && wo.platz === "stamm" ? X[1][0] : 0, g = X ? X[0][1] - X[0][0] : 7; let soll;
  /* lange Schwänze und große Flügel brauchen mehr Platz */
  if (X) soll = Math.max((X[1][1] - unten) * 1.25, g * .92, L.fliegt ? F.spann * 1.7 : 0) / 8.6; else soll = 1 + Math.max(0, S.l + S.spiess / 3 - 1.4) * .16 + (L.fliegt ? Math.max(0, (F.g * F.l || 0) - 1.1) * .9 : 0); weit += (soll - weit) * fm;
  const ziel = X ? [h.x, (unten + X[1][1]) / 2 + Math.max(0, h.y) * (L.fliegt ? 1 : .15), h.z] : [h.x * (L.fliegt ? 1 : .8), 2.95 + Math.max(0, 34 - K.zr) * .125 + h.y * (L.fliegt ? 1 : .15), h.z]; K.m = v.mi(K.m, ziel, fm); neu = false;
  /* Der Vogel sitzt in der Mitte des freien Teils zwischen Name und Leiste: Ausschnitt nach oben schieben (K.oy), im schmalen Bild weiterer Winkel */
  const fov = 2 * Math.atan(Math.tan(.13) / hoch * Math.max(1, 1.12 * hoch / a)), t = Math.tan(fov / 2), r = K.r * weit, A = [Math.sin(K.w) * Math.cos(K.e), Math.sin(K.e), Math.cos(K.w) * Math.cos(K.e)], /* am senkrechten Stamm ist oben die x-Achse des Modells */ o = v.p(K.m, oben[1] ? A : [A[1] * oben[0], -A[0] * oben[0], A[2]], r); if (!wo.flug && oben[1]) o[1] = Math.max(o[1], .25 * weit);
  const V = M.blick(o, K.m, oben), welt = (x, y, z) => oben[1] ? [x, y, z] : [-y * oben[0], x * oben[0], z], Q = M.linse(fov, a, 3 * Math.max(1, weit * .6), 260 * Math.max(1, weit)), VP = M.mal(Q, V); for (let i = 0; i < 16; i += 4) VP[i + 1] += K.oy * VP[i + 3];
  const T = h.zeit, mitte = [h.x, 0, h.z], licht = p => { gl.useProgram(p.p); gl.uniformMatrix4fv(p.u.V, false, VP); gl.uniformMatrix4fv(p.u.uL, false, B.uL); gl.uniform1i(p.u.uS, 1); gl.uniform3fv(p.u.uSonne, B.sonne); }, fuss = k => h.fuss.flatMap(f => [f[0], f[1], f[2], Math.exp(-Math.max(0, f[1]) * k)]);
  const gras = (m, G, F) => { licht(pM); gl.uniform1f(pM.u.T, T); gl.uniform1f(pM.u.G, G); gl.uniform3fv(pM.u.Q, [0, 0, 0]); ["D", "E", "J"].forEach((n, i) => gl.uniform3fv(pM.u[n], F[i])); gl.bindVertexArray(m.o); gl.drawElementsInstanced(gl.TRIANGLES, 9, gl.UNSIGNED_SHORT, 0, m.n); };
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, panorama(wo.kulisse)); gl.activeTexture(gl.TEXTURE0);
  B.zeichne(h, { V: VP, auge: o }, { w: W, h: H, vorher() {
    gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.BLEND); gl.depthMask(false); gl.disable(gl.DEPTH_TEST); gl.useProgram(pW.p); gl.uniform1i(pW.u.uP, 4); gl.uniform3fv(pW.u.X, welt(V[0], V[4], V[8])); gl.uniform3fv(pW.u.Y, welt(V[1], V[5], V[9])); gl.uniform3fv(pW.u.F, welt(-V[2], -V[6], -V[10])); gl.uniform3f(pW.u.K, t * a, t, K.oy); gl.bindVertexArray(oW); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.DEPTH_TEST); gl.depthMask(true);
    if (wo.platz === "stamm" && !wo.flug) { licht(pS); gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, stamm.T); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(pS.u.uB, 5); gl.uniform4fv(pS.u["F[0]"], fuss(1.5)); gl.bindVertexArray(stamm.o); gl.drawElements(gl.TRIANGLES, stamm.n, gl.UNSIGNED_SHORT, 0); gras(stamm.m, 0, GRUEN); }
    if (wo.platz === "boden" && !wo.flug) { licht(pF); gl.uniform3fv(pF.u.Q, [0, 0, 0]); gl.uniform1f(pF.u.G, g); gl.uniform1f(pF.u.sand, sandig ? 1 : 0); gl.uniform4fv(pF.u["F[0]"], fuss(.8)); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.bindVertexArray(oF); gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0); gl.disable(gl.BLEND); if (!sandig) gras(wiese, g, GRAS); }
    gl.bindVertexArray(null);
  } });
  if (nass) { kopieren(W, H); gl.useProgram(pN.p); gl.uniformMatrix4fv(pN.u.V, false, VP); gl.uniform3fv(pN.u.A, o); gl.uniform3fv(pN.u.Q, mitte); gl.uniform1f(pN.u.T, T); gl.uniform1f(pN.u.G, g); gl.uniform1f(pN.u.W, Math.exp(-Math.max(0, h.y))); gl.uniform1i(pN.u.uP, 4); gl.uniform1i(pN.u.uC, 3); gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.bindVertexArray(oN); gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0); gl.bindVertexArray(null); gl.disable(gl.BLEND); }
  /* überall deckend */ gl.colorMask(false, false, false, true); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.colorMask(true, true, true, true); gl.activeTexture(gl.TEXTURE0);
  return L.fliegt || K.umlauf || Math.abs(K.zw - K.w) + Math.abs(K.ze - K.e) > .004 || Math.abs(K.zr - K.r) > .05;
}
return { gl, K, setze, bild, KULISSEN, get L() { return L; }, get B() { return B; }, weg() { frei(); B = null; gl.getExtension("WEBGL_lose_context")?.loseContext(); c.width = c.height = 0; } };
};

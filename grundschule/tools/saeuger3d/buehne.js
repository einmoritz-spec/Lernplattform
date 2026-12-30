/* Bühne für die Vorschau: Ufer eines flachen Waldbachs im späten Nachmittagslicht, Kamera, Knöpfe, Messung.
   Das Tier selbst steht in saeuger3d-knochen.js, saeuger3d.js und saeuger3d-leben.js. Maße in cm, Blick des Tiers +x, seine rechte Seite +z. */
(async () => {
"use strict";
const { M, v, auf, mi, klemm } = Saeuger3D, $ = i => document.getElementById(i), c = $("c"), film = new URLSearchParams(location.search).has("film"); if (film) document.body.classList.add("pur");
const gl = c.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: film }); if (!gl) { $("fehler").textContent = "Dieses Gerät kann die 3D-Ansicht leider nicht zeigen (WebGL 2 fehlt)."; return; }
/* Einzige Ladestelle */
/* Art aus der Adresse (#rotfuchs). Veröffentlicht liegen die Daten als Skript mit Base64 daneben (packen.js), sonst als .bin */
/* #fischotter~wasser: dieselbe Bühne als See */ const [ART, IM_WASSER] = (([, a, w]) => [a || "waschbaer", !!w])(location.hash.slice(1).match(/^([a-z0-9-]+)(~wasser)?$/) || []); addEventListener("hashchange", () => location.reload());
const hole = id => window.SAEUGER_LISTE ? new Promise((ja, nein) => { const s = document.createElement("script"); s.src = `daten/${id}.js`; s.onload = () => { const t = atob(window.SAEUGER_DATEN[id]), b = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) b[i] = t.charCodeAt(i); ja(b.buffer); }; s.onerror = () => nein(Error(id + " fehlt")); document.head.append(s); }) : fetch(`daten/${id}.bin`).then(r => { if (!r.ok) throw Error(id + " fehlt"); return r.arrayBuffer(); });
const bin = await hole(ART), KOPF = JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 4, new DataView(bin).getUint32(0, true)))), WAL = KOPF.bauart === "wal", SCHWIMMT = WAL || KOPF.bauart === "robbe" || (KOPF.wesen.kann || []).includes("schwimmen"), SEE = WAL || IM_WASSER && SCHWIMMT;

/* ---------- Gelände ---------- */
const PEGEL = -1.5, BREIT = SEE ? 520 : 78, LINKS = SEE ? -150 : 29; let saat = 7; const zu = () => (saat = saat * 16807 % 2147483647) / 2147483647;
/* Abstand zum Ufer in cm: negativ an Land, positiv im Bach, ab BREIT das andere Ufer. Steht wortgleich im Schattierer (UFER) */
const ufer = (x, z) => { const k = z + 8, a = k > 0 ? -.011 : .004, s = LINKS + a * k * k + 1.3 * Math.sin(z * .11 + .6) + .7 * Math.sin(z * .27), t = 2 * a * k; return (x - s) / Math.sqrt(1 + t * t); };
const UFER = `float ufer(vec2 p){float k=p.y+8.,a=k>0.?-.011:.004,s=${LINKS.toFixed(1)}+a*k*k+1.3*sin(p.y*.11+.6)+.7*sin(p.y*.27),t=2.*a*k;return (p.x-s)/sqrt(1.+t*t);}`;
const boden = (x, z) => { const d = ufer(x, z), r = Math.hypot(x, z), land = 1 - auf(-9, 1, d), druben = auf(BREIT - 16, BREIT + 8, d);
  const wellig = .20 * Math.sin(x * .11 + 1) * Math.cos(z * .13) + .13 * Math.sin(x * .07 + z * .17 + 2);
  const weit = auf(55, 170, r) * (2.2 + 2.6 * Math.sin(x * .031 + 1.3) * Math.sin(z * .027 + .5)) + auf(150, 400, r) * 9;
  const saum = Math.exp(-(d + 1) * (d + 1) * .03) * (.55 * Math.sin(x * .31 + z * .23) * Math.sin(z * .37 - x * .12 + 1) + .3 * Math.sin(z * .62 + x * .45));
  return saum + wellig * Math.max(land, druben) + weit * Math.max(land, druben) - (5.2 * auf(-7, 9, d) + 2.6 * auf(9, 34, d) + (SEE ? 38 * auf(12, 90, d) : 0)) * (1 - druben) + druben * 1.6; };
/* Stelle im flachen Wasser, an die die Vorderpfoten greifen; das Tier steht gut 20 cm dahinter an Land */ /* y: Höhe der tastenden Ballen, knapp über dem Grund; pegel: Wasserspiegel */ const wasser = { x: 34, z: 0, y: Math.max(boden(33, 0) + .4, PEGEL - 2.4), pegel: PEGEL, richt: 0 };

/* ---------- Tier einsetzen ---------- */
const B = Saeuger3D.bild(gl, bin, { boden }); B.sonne = v.e([.42, .62, .62]); /* warmes Abendlicht */ if (B.sf) B.sf = [B.sf[0] * 1.12, B.sf[1] * 1.0, B.sf[2] * .84];
const geruest = B.geruest || Saeuger3D.geruest(B.art.gelenke), L = Saeuger3D.leben(film ? 5 : Date.now() % 9999 + 1, { art: B.art, geruest, boden, ...(SEE ? { raum: { x: [-52, 52], z: [-26, 20] }, nass: true, pegel: PEGEL } : { raum: { x: [-34, 13], z: [-11, 7] }, wasser }) });
window.Buehne = { gl, B, L, boden, wasser }; if (B.art && B.art.name) document.title = B.art.name + " in 3D";

/* ---------- Schattierer ---------- */
const pr = (a, b) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, a], [gl.FRAGMENT_SHADER, b]]) { const h = gl.createShader(t); gl.shaderSource(h, "#version 300 es\nprecision highp float;precision highp int;\n" + s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const x = gl.getActiveUniform(p, i).name; u[x] = gl.getUniformLocation(p, x); } return { p, u }; };
const RAU = `float hs(vec2 p){uvec2 u=uvec2(ivec2(p)+ivec2(32768));u=u*uvec2(1597334673u,3812015801u);uint n=(u.x^u.y)*1597334673u;return float(n>>8)/16777216.;}float n2(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return .5*n2(p)+.26*n2(p*2.1+7.3)+.15*n2(p*4.3+3.1)+.09*n2(p*8.7+1.7);}
vec3 ton(vec3 c){float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.90);float m=max(c.r,max(c.g,c.b));c*=(1.-exp(-m*1.15))/max(m,1e-4);c=pow(clamp(c,0.,1.),vec3(1./2.2));return mix(c,c*c*(3.-2.*c),.5);}`;
/* Wald weit hinten: nur Farbe und Licht, nach Blickrichtung. Der Boden läuft in der Ferne in dieselbe Farbe aus, und der Bach spiegelt sie */
const WALD = `uniform vec3 uSonne;float wo(vec2 p){return n2(p)*.6+n2(mat2(.8,.6,-.6,.8)*p*1.9+5.)*.4;}
vec3 wald1(float w,float h,vec2 v){vec2 g=vec2(w+v.x,h);
vec3 c=mix(vec3(.052,.050,.022),vec3(.350,.275,.100),smoothstep(-.05,.14,h+.10*(wo(g*9.)-.5)));
c=mix(c,vec3(.86,.64,.25),smoothstep(.36,.70,wo(g*vec2(7.,6.)+4.))*smoothstep(.0,.17,h)*.80);c=mix(c,vec3(.170,.160,.052),smoothstep(.48,.76,wo(g*vec2(10.,8.)+19.))*.65);
/* Stämme in zwei Tiefen, weich */for(int i=0;i<2;i++){float s=i==0?11.:5.5,x=(g.x+h*.05*float(i))*s+float(i)*7.,z=floor(x),a=hs(vec2(z,3.+float(i))),b=hs(vec2(z,17.)),q=x-z-.5-(b-.5)*.45,br=mix(.09,.20,a),k=smoothstep(br+.13,br-.07,abs(q))*step(.42,a)*smoothstep(-.03,.04,h)*(1.-smoothstep(.55,.95,h));vec3 t=mix(vec3(.105,.080,.045),vec3(.052,.040,.026),float(i));t+=vec3(.20,.12,.045)*smoothstep(-.02,-br,q)*(.4+.6*b);c=mix(c,t,k*(i==0?.50:.72));}
/* Lichtkreise */for(int i=0;i<2;i++){vec2 q=g*(17.+12.*float(i))+float(i)*13.,z=floor(q),f=q-z-.5;vec2 o=vec2(hs(z),hs(z+31.))-.5;float r=.24+.16*hs(z+7.),e=length(f-o*.25);c+=vec3(.78,.56,.23)*smoothstep(r,r-.09,e)*step(.62,hs(z+3.))*(.12+.32*hs(z+11.))*smoothstep(.02,.11,h)*smoothstep(.36,.58,wo(g*8.+40.));}return c;}
vec3 wald(vec3 d,vec3 P){float w=atan(d.z,d.x),h=d.y;vec2 v=vec2(dot(P.xz,vec2(-d.z,d.x))*.0009,0.);vec3 c=wald1(w,h,v);if(w>2.3)c=mix(c,wald1(w-6.2831853,h,v),smoothstep(2.3,3.1415927,w));
/* oben Laubdach ohne Pol */if(h>.6)c=mix(c,vec3(.50,.47,.25)*(.55+.9*n2(d.xz*4.+20.)),smoothstep(.6,.88,h));
vec3 s=normalize(vec3(uSonne.x,.28,uSonne.z));float g=max(0.,dot(d,s));c+=vec3(.55,.36,.13)*(pow(g,5.)*.45+pow(g,28.)*.5)*smoothstep(-.15,.15,h);return c*1.75;}
vec3 ferne(vec3 c,vec3 p,vec3 A){float f=smoothstep(100.,300.,length(p.xz));if(f>.003)c=mix(c,wald(normalize(p-A),A),f);return c;}`;
const SCH = `uniform highp sampler2DShadow uS;uniform mat4 uL;uniform vec3 uSF;float sch(vec3 p,vec3 n){vec3 s=(uL*vec4(p+n*.35,1.)).xyz*.5+.5;s.z-=.0015;if(any(lessThan(s.xy,vec2(.01)))||any(greaterThan(s.xy,vec2(.99))))return 1.;float r=0.;for(int i=0;i<8;i++){float f=float(i),k=sqrt((f+.5)/8.)*.0065;r+=texture(uS,vec3(s.xy+vec2(cos(f*2.4),sin(f*2.4))*k,s.z));}return r/8.;}
/* Lichtflecken durch das Laubdach, um das Tier herum ruhig */float laub(vec3 p){vec2 q=p.xz-uSonne.xz/uSonne.y*p.y;return mix(1.,smoothstep(.34,.54,n2(q*.022+3.)*.65+n2(q*.055+9.)*.35),.72*smoothstep(35.,95.,length((q+vec2(5.,0.))*vec2(.8,1.))));}
vec3 himmel(float y){return mix(vec3(.17,.14,.08),vec3(.60,.62,.55),y*.5+.5);}`;
/* Wellen: Steigung der Wasserfläche. R = Ringe um die Pfoten (x, z, Stärke, Phase) */
const WELLE = `uniform float T;uniform vec4 R[4];float hw(vec2 p){vec2 q=vec2(dot(p,vec2(.94,.34)),dot(p,vec2(-.34,.94)));return n2(q*vec2(.17,.10)-vec2(0.,T*.55))*1.5+n2(q*vec2(.42,.26)+vec2(T*.25,-T*1.1)+7.)*.62+n2(q*vec2(1.05,.70)+vec2(-T*.7,-T*1.7)+3.)*.17;}
vec2 welle(vec2 p){float e=.35,a=hw(p);vec2 g=vec2(hw(p+vec2(e,0.))-a,hw(p+vec2(0.,e))-a)/e;g*=.30;for(int i=0;i<4;i++){if(R[i].z<.01)continue;vec2 d=p-R[i].xy;float l=length(d)+.01;g+=d/l*cos(l*1.25-R[i].w)*R[i].z*.42*exp(-l*.085)*smoothstep(.6,2.5,l);}return g;}`;
const LAGE = `const float L0=75.,C0=34.;vec2 karte(vec2 x){vec2 a=abs(x),t=max(a-L0,0.)/C0;return sign(x)*(min(a,vec2(L0))+C0*t/(1.+t))/(L0+C0);}`;

/* ---------- Boden einmal vorab auf ein Bild rechnen: Laub, Erde, Moos, Kiesel. Alpha = Höhe ---------- */
const GR = 2048, tB = gl.createTexture(); {
  const p = pr("in vec2 a;out vec2 u;void main(){u=a;gl_Position=vec4(a,0.,1.);}", `in vec2 u;out vec4 o;uniform float uG;${RAU}${UFER}
const float L0=75.,C0=34.;vec2 welt(vec2 k){vec2 y=abs(k)*(L0+C0),s=min(max(y-L0,0.)/C0,.93);return sign(k)*(min(y,vec2(L0))+C0*s/(1.-s));}
mat2 dr(float w){float c=cos(w),s=sin(w);return mat2(c,s,-s,c);}
/* Farbe und Höhe werden Lage für Lage übereinandergelegt */
void blatt(vec2 p,float g,float n,float dichte,inout vec3 c,inout float h){vec2 q=p/g+n*17.3,z=floor(q);float best=0.;vec3 bc=c;float bh=h,ao=0.;
for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 k=z+vec2(i,j);float a=hs(k+n*5.),b=hs(k+41.+n),e=hs(k+87.+n);if(a>dichte)continue;vec2 m=(q-k-.5-(vec2(b,e)-.5)*.9)*dr(a*61.+b*9.);float gr=.46+.24*e;m/=gr;m.x+=m.y*m.y*(b-.5)*.35;
float y=m.y,eiche=step(.78,b),br=.50*pow(max(0.,1.-y*y),.72)*(1.-.28*y)*(1.+eiche*.26*sin(y*13.+1.));float sd=br-abs(m.x);if(abs(y)>1.18)continue;if(abs(y)>1.)sd=-(abs(y)-1.)-abs(m.x);ao=max(ao,smoothstep(-.20,.02,sd)*step(.001,1.2-abs(y)));if(sd<0.)continue;float rang=.05+fract(a*37.7+e*5.);if(rang<best)continue;best=rang;
vec3 f=e<.36?vec3(.170,.098,.050):e<.68?vec3(.118,.072,.042):e<.88?vec3(.205,.138,.074):e<.96?vec3(.245,.165,.072):vec3(.180,.078,.038);f*=.70+.5*b;f*=.78+.44*n2(m*3.+a*90.);f=mix(f,vec3(.055,.034,.020),smoothstep(.60,.85,n2(m*5.+b*70.))*.55);
float rippe=smoothstep(.045,.008,abs(m.x)),ader=smoothstep(.55,1.,sin((abs(m.x)*1.1-y)*24.))*smoothstep(.0,.08,sd);f=mix(f,f*1.45,rippe*.55+ader*.20);f*=(.86+.14*smoothstep(0.,.08,sd))*(.80+.45*rang);bc=f;bh=h+.10+.16*rang+.22*m.x*m.x*(b*2.-.6)+.10*y*y*e-rippe*.03-ader*.012;}
c=best>0.?bc:c*(1.-.34*ao);h=best>0.?bh:h;}
void kiesel(vec2 p,float g,float n,float dichte,inout vec3 c,inout float h){vec2 q=p/g+n*11.7,z=floor(q);float best=0.,ao=0.;vec3 bc=c;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 k=z+vec2(i,j);float a=hs(k+n*7.),b=hs(k+23.+n),e=hs(k+61.+n);if(e>dichte)continue;vec2 m=(q-k-.5-(vec2(a,b)-.5)*.6)*dr(b*40.);m.x*=1.+.45*a;float r=.34+.17*b;r*=1.+.09*sin(atan(m.y,m.x)*3.+a*20.);float l=length(m)/r;ao=max(ao,smoothstep(1.35,.95,l));if(l>1.)continue;float x=sqrt(1.-l*l*.98)*(.5+.5*b);if(x<best)continue;best=x;
float t=fract(a*7.3+b*3.);vec3 f=t<.30?vec3(.190,.180,.160):t<.52?vec3(.130,.120,.108):t<.72?vec3(.225,.180,.125):t<.88?vec3(.170,.115,.075):vec3(.340,.320,.280);f*=.75+.5*a;f*=.80+.40*fb(m*5.+a*50.);f=mix(f,f*1.5,smoothstep(.90,1.,sin(m.x*9.*b+m.y*14.+a*9.))*.35);bc=f*(.55+.45*smoothstep(1.,.55,l));}
c=best>0.?bc:c*(1.-.6*ao);h=best>0.?h+best*g*.13:h;}
void nadel(vec2 p,float g,float n,inout vec3 c,inout float h){vec2 q=p/g+n*3.1,z=floor(q),f=q-z-.5;float a=hs(z+n),b=hs(z+9.+n);vec2 m=(f-(vec2(a,b)-.5)*.3)*dr(a*30.);m.y+=m.x*m.x*(b-.5);float w=smoothstep(.018,.008,abs(m.y))*step(abs(m.x),.30+.1*b)*step(.35,b);c=mix(c,vec3(.24,.15,.075)*(.5+a),w*.85);h+=w*.05;}
vec4 punkt(vec2 p){float d=ufer(p),dd=min(d,${BREIT}.-d),n=fb(p*.05+4.);
vec3 c=mix(vec3(.060,.040,.025),vec3(.125,.085,.052),fb(p*.35))*(.65+.7*n2(p*3.1));float h=.25*fb(p*.6)+.06*n2(p*4.);
float kies=smoothstep(-5.,2.5,dd+(n-.5)*13.);vec3 sand=mix(vec3(.105,.078,.048),vec3(.200,.155,.098),fb(p*.22+9.))*(.75+.5*n2(p*6.));c=mix(c,sand,kies);
float moos=smoothstep(.50,.60,fb(p*.034+31.)+.025+.10*smoothstep(25.,60.,length(p*vec2(.7,1.)))-.06)*(1.-smoothstep(-8.,-3.,dd));
float mk=n2(p*2.3)*.5+n2(p*5.3)*.5;c=mix(c,mix(vec3(.020,.026,.006),mix(vec3(.085,.100,.022),vec3(.125,.100,.030),n2(p*.2+3.)),mk),moos);h+=moos*(.25+.4*mk+.5*n2(p*.5));
/* Kies: im Bach dicht, am Ufer einzelne */float kd=clamp(kies*1.05-.12,0.,1.);kiesel(p,1.6,1.,kd*.95,c,h);kiesel(p,3.3,2.,kd*.72,c,h);kiesel(p,6.4,3.,kd*.42,c,h);
float la=(1.-smoothstep(-7.,1.,dd+(n2(p*.13)-.5)*7.))*(1.-moos*.80);nadel(p,3.2,1.,c,h);blatt(p,4.7,1.,la*.92,c,h);nadel(p,4.1,2.,c,h);blatt(p,5.7,2.,la*.70+.035,c,h);blatt(p,5.2,3.,la*.42+.02,c,h);if(dd<-2.)nadel(p,5.2,3.,c,h);
c*=.80+.40*fb(p*.045+50.);return vec4(c,h);}
/* zwei Proben je Bildpunkt glätten die Blattränder */void main(){vec2 e=vec2(.27,.12)*2./uG;vec4 a=(punkt(welt(u+e))+punkt(welt(u-e)))*.5;o=vec4(sqrt(clamp(a.rgb*1.6,0.,1.)),clamp(a.a*.5,0.,1.));}`);
  const b = gl.createBuffer(), f = gl.createFramebuffer(), g = Math.min(GR, gl.getParameter(gl.MAX_TEXTURE_SIZE)); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, tB); gl.texStorage2D(gl.TEXTURE_2D, Math.floor(Math.log2(g)) + 1, gl.RGBA8, g, g); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tB, 0); gl.viewport(0, 0, g, g); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
  gl.useProgram(p.p); gl.uniform1f(p.u.uG, g); const o = gl.createVertexArray(); gl.bindVertexArray(o); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  /* in Kacheln, damit schwache Grafikchips nicht aussteigen */ gl.enable(gl.SCISSOR_TEST); for (let i = 0; i < 16; i++) { gl.scissor(i % 4 * g / 4, (i >> 2) * g / 4, g / 4, g / 4); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.flush(); } gl.disable(gl.SCISSOR_TEST);
  gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); const an = gl.getExtension("EXT_texture_filter_anisotropic"); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(f); gl.deleteProgram(p.p); gl.bindVertexArray(null); gl.activeTexture(gl.TEXTURE0);
}
const pW = pr("in vec2 a;out vec2 u;void main(){u=a;gl_Position=vec4(a,.9999,1.);}", `in vec2 u;out vec4 o;uniform vec3 X,Y,F;uniform vec2 K;uniform vec3 A;${RAU}${WALD}
void main(){vec3 d=normalize(F+X*u.x*K.x+Y*u.y*K.y);o=vec4(ton(wald(d,A))+(hs(gl_FragCoord.xy)-.5)*.012,1.);}`);
/* unter Wasser: Farbe schluckt mit der Tiefe */
const TIEF = `const float PEG=${PEGEL.toFixed(2)};vec3 nass(vec3 c,float y,vec3 A,vec3 p){float t=PEG-y;if(t>0.){float weg=t*(1.+.35/max(.25,normalize(A-p).y+.15));c*=exp(-vec3(.070,.046,.075)*weg)*mix(1.,.72,min(1.,t*2.));}return c;}`;
const pB = pr(`in vec3 a;in vec3 b;uniform mat4 V;out vec3 p,n;void main(){p=a;n=b;gl_Position=V*vec4(a,1.);}`, `in vec3 p,n;out vec4 o;uniform vec3 A;uniform vec4 F[4];uniform vec3 Kp[5];uniform sampler2D uB;${RAU}${UFER}${WALD}${SCH}${WELLE}${TIEF}${LAGE}
void main(){vec3 N=normalize(n);vec2 q=p.xz;float t=PEG-p.y,unter=smoothstep(0.,.5,t);vec2 g=vec2(0.);vec3 E=normalize(A-p);
if(t>0.){vec2 w=p.xz+E.xz/max(.12,E.y)*t;g=welle(w);q-=g*min(t,4.)*1.5;}
vec2 k=karte(q)*.5+.5;float un=smoothstep(55.,190.,length(p.xz))*2.6;vec4 s0=texture(uB,k,un);float e=.14;float hx=texture(uB,karte(q+vec2(e,0.))*.5+.5).a-s0.a,hz=texture(uB,karte(q+vec2(0.,e))*.5+.5).a-s0.a;float r=length(p.xz),nah=1.-smoothstep(60.,170.,r);
vec3 c=s0.rgb*s0.rgb/1.6;c*=1.+.28*nah*(n2(q*9.)-.5)+.20*nah*(n2(q*21.)-.5);
vec3 Nf=normalize(N+vec3(clamp(-hx,-.045,.045),0.,clamp(-hz,-.045,.045))*nah*9.);float mulde=smoothstep(.0,.30,s0.a);
/* nasser Saum am Wasser */float saum=1.-smoothstep(.1,1.5+.5*n2(p.xz*.35),p.y-PEG);c*=mix(1.,.50,saum);
float s=sch(p,N)*laub(p);float di=clamp((dot(Nf,uSonne)+.06)/1.06,0.,1.);
/* weiche Schatten unter Pfoten und Bauch */float kt=1.;for(int i=0;i<4;i++){vec2 d=p.xz-F[i].xz;kt*=1.-.55*exp(-dot(d,d)*.16)*F[i].w;}for(int i=0;i<4;i++){vec3 m=mix(Kp[i],Kp[i+1],.5);vec2 d=p.xz-m.xz;kt*=1.-.24*exp(-dot(d,d)*.0085)*clamp(1.35-m.y*.028,0.,1.);}
vec3 l=uSF*1.22*di*s+himmel(Nf.y)*.88*kt*mix(.55,1.,mulde);
if(t>0.){/* Lichtnetz am Grund */vec2 w=p.xz*.30+g*.8;float a=n2(w+vec2(T*.45,T*.2)),b=n2(w*1.35+vec2(-T*.35,T*.4)+5.);float net=pow(1.-abs(a-b),9.);l+=uSF*s*(net*1.05-.22)*smoothstep(.2,2.,t)*(1.-.4*smoothstep(4.,9.,t));}
c*=l;c=nass(c,p.y,A,p);
if(saum>.01&&t<.3){vec3 H=normalize(E+uSonne);float f=pow(1.-max(0.,dot(Nf,E)),5.);c+=saum*(uSF*s*pow(max(0.,dot(normalize(mix(N,Nf,.6)),H)),60.)*.05+wald(reflect(-E,normalize(mix(N,Nf,.35))),A)*(.015+.30*f))*(1.-unter);}
o=vec4(ton(ferne(c*.98,p,A)),1.);}`);
const pA = pr(`in vec3 a;uniform mat4 V;out vec3 p;out float t;void main(){t=${PEGEL.toFixed(2)}-a.y;p=vec3(a.x,${PEGEL.toFixed(2)},a.z);gl_Position=V*vec4(p,1.);}`, `in vec3 p;in float t;out vec4 o;uniform vec3 A;uniform vec3 Kp[5];${RAU}${WALD}${SCH}${WELLE}
void main(){if(t<0.)discard;vec3 E=normalize(A-p);float fern=smoothstep(60.,260.,length(p.xz));vec2 g=welle(p.xz)*mix(1.,.35,fern);float rand=smoothstep(0.,1.1,t);g*=.35+.65*rand;vec3 N=normalize(vec3(-g.x,1.,-g.y));float ne=max(.02,dot(N,E));float f=.022+.978*pow(1.-ne,5.);f=min(f,.80);
vec3 r=reflect(-E,N);r.y=abs(r.y);vec3 c=wald(normalize(vec3(r.x,r.y*1.15+.03,r.z)),A)*.80;
/* das Tier spiegelt sich grob: Kugeln entlang der Wirbelsäule */float m=0.;for(int i=0;i<4;i++)for(int j=0;j<2;j++){vec3 k=mix(Kp[i],Kp[i+1],float(j)*.5)-p;float l=max(0.,dot(k,r)),e=length(k-r*l),ra=i<2?8.5:i==2?7.:6.;m=max(m,smoothstep(ra+2.5,ra-2.5,e)*step(.1,l));}c=mix(c,vec3(.115,.100,.080),m*.88);
float s=sch(p,vec3(0,1,0))*laub(p);float gl=pow(max(0.,dot(N,normalize(E+uSonne))),420.);
/* Wellenkämme fangen Licht */float kamm=clamp(dot(g,-uSonne.xz)*2.2-.10,0.,.55)*(1.-fern);float tr=(1.-exp(-t*.026))*(.55+.45*s);vec3 trueb=vec3(.075,.080,.042);float a=(f+tr*(1.-f))*rand;
vec3 w=ferne(c,p,A);o=vec4((ton(w)*f+ton(trueb*(.6+.5*s))*tr*(1.-f)+vec3(1.,.90,.66)*(min(1.,gl*2.4)*.8+kamm*.40)*(.35+.65*s))*rand,a);}`);
const pK = pr(`in vec3 a;in vec4 i;in vec4 k;uniform mat4 V;out vec3 p,n,q;out float z;float bu(vec3 a){return sin(a.x*2.1+k.z*9.)*sin(a.y*1.7+k.z*5.)*sin(a.z*2.4+k.z*7.);}void main(){float c=cos(k.y),s=sin(k.y);vec3 g=i.w*vec3(1.,k.x,.78+.2*k.w),b=a*(1.+.16*bu(a)),N=normalize(a/vec3(1.,k.x,.78+.2*k.w)-.0*b);b*=g;p=i.xyz+vec3(c*b.x+s*b.z,b.y,-s*b.x+c*b.z);n=vec3(c*N.x+s*N.z,N.y,-s*N.x+c*N.z);z=k.z;q=a*i.w+k.z*40.;gl_Position=V*vec4(p,1.);}`,
`in vec3 p,n,q;in float z;out vec4 o;uniform vec3 A;${RAU}${WALD}${SCH}${TIEF}
void main(){vec3 N=normalize(n),E=normalize(A-p);float a=fb(q.xz*.45+q.y*.21),b=fb(q.xy*1.6+q.z*.9),b2=fb((q.xy+.12)*1.6+q.z*.9);N=normalize(N+vec3(b2-b,0.,b-b2)*1.4);
vec3 c=mix(mix(vec3(.100,.095,.085),vec3(.155,.125,.090),z),mix(vec3(.225,.215,.190),vec3(.25,.205,.15),z),a*.6+b*.5)*(.7+.5*b);c=mix(c,vec3(.27,.28,.22),smoothstep(.60,.68,fb(q.xz*.8+7.))*.4);
float mo=smoothstep(.52,.66,fb(q.xz*.30+3.)+.32*N.y-.17)*smoothstep(1.,3.,p.y-PEG);c=mix(c,mix(vec3(.030,.038,.008),vec3(.115,.120,.028),n2(q.xz*3.)*.6+n2(q.zx*7.)*.4),mo);
float na=1.-smoothstep(.2,1.4+.6*a,p.y-PEG);c*=mix(1.,.45,na);float s=sch(p,normalize(n))*laub(p),di=clamp((dot(N,uSonne)+.08)/1.08,0.,1.);float ao=smoothstep(-1.5,3.,p.y-PEG)*.35+.65;
c*=uSF*di*s+himmel(N.y)*ao;c=nass(c,p.y,A,p);float f=pow(1.-max(0.,dot(N,E)),5.);c+=(na*.9+.1)*(1.-mo)*step(PEG,p.y)*(uSF*s*pow(max(0.,dot(N,normalize(E+uSonne))),45.)*.22+wald(reflect(-E,N),A)*(.02+.25*f)*na);
o=vec4(ton(ferne(c,p,A)),1.);}`);
/* Pflanzen, die zwischen Kamera und Tier stehen, ducken sich weg */
const WEG = `uniform vec3 A,Z;float frei(vec2 w){vec2 d=A.xz-Z.xz;float l=length(d);if(l<1.)return 1.;d/=l;vec2 r=w-Z.xz;float v=dot(r,d),s=abs(r.x*d.y-r.y*d.x);return 1.-smoothstep(12.,40.,v)*(1.-smoothstep(50.,85.,s-v*.06))*smoothstep(1.35,.9,(A.y-Z.y)/l);}`;
const pG = pr(`in vec2 a;in vec4 i;in vec4 k;uniform mat4 V;uniform float T;${WEG}out float h,z;out vec3 p,n;void main(){float g=i.w*frei(i.xz),y=a.y;vec2 l=k.xy+vec2(.05,.03)*sin(T*1.1+i.x*.06+i.z*.05)+.02*sin(T*2.7+i.x);vec3 s=normalize(vec3(-k.y-.01,0.,k.x));vec2 b=l*y*y*g;vec3 w=i.xyz+vec3(b.x,g*(y-.30*dot(l,l)*y*y),b.y)+s*a.x*k.w*(1.-y*y);h=y;z=k.z;p=w;n=normalize(vec3(l.x*.3,1.,l.y*.3)+s*a.x*.45);gl_Position=V*vec4(w,1.);}`,
`in float h,z;in vec3 p,n;out vec4 o;${RAU}${WALD}${SCH}uniform vec3 A;void main(){vec3 E=normalize(A-p);float s=sch(p,vec3(0,1,0))*laub(p),gegen=pow(max(0.,dot(-E,uSonne)),2.);vec3 c=mix(vec3(.045,.045,.016),mix(vec3(.125,.140,.036),vec3(.260,.205,.090),z),h);c*=uSF*(.18+.62*h)*s*(1.+1.3*gegen*h)+vec3(.50,.53,.44)*(.35+.65*h);o=vec4(ton(ferne(c,p,A)),1.);}`);
/* Farnwedel: gebogener Streifen, Fiedern im Schattierer ausgeschnitten */
const pF = pr(`in vec2 a;in vec4 i;in vec4 k;uniform mat4 V;uniform float T;${WEG}out vec2 u;out vec3 p,n;out float z;void main(){float t=a.y,g=i.w*mix(.25,1.,frei(i.xz)),w=k.x;vec2 r=vec2(cos(w),sin(w));float st=k.y,wi=sin(T*.8+k.z*20.)*.03*t*t;vec3 m=i.xyz+vec3(r.x,0.,r.y)*g*(t*.42+t*t*.40)+vec3(0.,g*(st*t-st*.78*t*t*t)*frei(i.xz),0.);vec3 s=vec3(-r.y,wi*3.,r.x);float b=g*.23*k.w;p=m+s*a.x*b+vec3(0.,-abs(a.x)*b*.28,0.)+vec3(wi*g,0.,0.);u=vec2(a.x,t);z=k.z;n=normalize(vec3(-r.x*(st*.3-t),1.,-r.y*(st*.3-t))+s*a.x*.35);gl_Position=V*vec4(p,1.);}`,
`in vec2 u;in vec3 p,n;in float z;out vec4 o;${RAU}${WALD}${SCH}uniform vec3 A;void main(){float x=abs(u.x),t=u.y,um=smoothstep(.03,.24,t)*pow(max(0.,1.-t),.62)*1.35;float q=t*25.-x*3.4,f=fract(q)-.5,sp=1.-x/max(um,.01);float br=.56*pow(max(0.,sp),.55)*(1.+.12*sin(x*60.));float w=max(1.-smoothstep(.013,.022,x),step(0.,sp)*smoothstep(0.,max(.06,fwidth(q)),br-abs(f)));if(w<.35)discard;
vec3 N=normalize(n),E=normalize(A-p);float s=sch(p,vec3(0,1,0))*laub(p),gegen=pow(max(0.,dot(-E,uSonne)),2.);vec3 c=mix(vec3(.040,.056,.014),vec3(.105,.122,.030),t*.6+.4*n2(vec2(floor(q),z*30.)));c=mix(c,vec3(.20,.135,.050),smoothstep(.75,1.05,z+.25*t)*.7);c*=.75+.45*smoothstep(.45,0.,abs(f));c*=uSF*(.35+.5*abs(dot(N,uSonne)))*s*(1.+1.2*gegen)+himmel(N.y)*(.45+.55*t);o=vec4(ton(ferne(c,p,A)),1.);}`);
/* einzelne aufgewölbte Blätter über dem gemalten Laub */
const pL = pr(`in vec2 a;in vec4 i;in vec4 k;uniform mat4 V;out vec2 u;out vec3 p,n;out float z;void main(){float g=i.w,c=cos(k.x),s=sin(k.x),wo=k.y,y=a.y,br=.50*pow(max(0.,1.-y*y),.72)*(1.-.28*y);vec3 b=vec3(a.x*br*g,(a.x*a.x*br*br*1.5+y*y*.30)*wo*g+.10,y*g);vec3 N=normalize(vec3(-a.x*br*3.*wo,1.,-y*.6*wo));p=i.xyz+vec3(c*b.x+s*b.z,b.y,-s*b.x+c*b.z);n=vec3(c*N.x+s*N.z,N.y,-s*N.x+c*N.z);u=vec2(a.x*br,y);z=k.z;gl_Position=V*vec4(p,1.);}`,
`in vec2 u;in vec3 p,n;in float z;out vec4 o;${RAU}${WALD}${SCH}uniform vec3 A;void main(){vec3 N=normalize(n);vec3 c=z<.45?vec3(.175,.100,.050):z<.75?vec3(.215,.145,.076):z<.95?vec3(.255,.170,.072):vec3(.190,.080,.038);c*=.75+.5*n2(u*4.+z*90.);c=mix(c,c*1.5,smoothstep(.04,.01,abs(u.x))*.5+smoothstep(.5,1.,sin((abs(u.x)*1.1-u.y)*24.))*.2);float s=sch(p,vec3(0,1,0))*laub(p),di=max(0.,dot(N,uSonne)),du=pow(max(0.,dot(normalize(p-A),uSonne)),2.);c*=uSF*(di+.5*du)*s+himmel(N.y)*.9;o=vec4(ton(ferne(c,p,A)),1.);}`);

/* ---------- Netze ---------- */
const vao = (p, P, D, l) => { const o = gl.createVertexArray(); gl.bindVertexArray(o); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, P, gl.STATIC_DRAW); let s = l.reduce((a, x) => a + x[1], 0) * 4, w = 0; for (const [n, k] of l) { const i = gl.getAttribLocation(p.p, n); if (i >= 0) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, k, gl.FLOAT, false, s, w); } w += k * 4; } if (D) { gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, D, gl.STATIC_DRAW); } gl.bindVertexArray(null); return o; };
const viele = (p, o, E) => { gl.bindVertexArray(o); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(E), gl.STATIC_DRAW); for (const [n, w] of [["i", 0], ["k", 16]]) { const i = gl.getAttribLocation(p.p, n); if (i < 0) continue; gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, w); gl.vertexAttribDivisor(i, 1); } gl.bindVertexArray(null); return E.length / 8; };
const oW = vao(pW, new Float32Array([-1, -1, 3, -1, -1, 3]), null, [["a", 2]]);
/* Gelände: Raster, in der Mitte 2,5 cm, außen weit */
const gel = (() => { const n = 74, P = [], D = [], W = [], la = i => { const t = 2 * i / n - 1, a = Math.abs(t) * 37; return Math.sign(t) * (a < 25 ? a * 2.6 : 65 + (a - 25) * 2.7 + Math.pow(a - 25, 3) * .188); }; for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) { const x = la(i), z = la(j), e = .8; P.push(x, boden(x, z), z, ...v.e([boden(x - e, z) - boden(x + e, z), 2 * e, boden(x, z - e) - boden(x, z + e)])); }
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + n + 1; for (const d of [[a, a + 1, b], [a + 1, b + 1, b]]) { D.push(...d); if (d.some(k => P[k * 6 + 1] < PEGEL)) W.push(...d); } } return { P: new Float32Array(P), D: new Uint16Array(D), W: new Uint16Array(W) }; })();
const oB = vao(pB, gel.P, gel.D, [["a", 3], ["b", 3]]), oA = vao(pA, gel.P, gel.W, [["a", 3], ["b", 3]]);
/* Steine: Kugel aus einem Würfel, je Stein anders verbeult */
const kugel = (() => { const P = [], D = [], n = 7; for (const [a, b, d] of [[0, 1, 2], [1, 2, 0], [2, 0, 1]]) for (const s of [1, -1]) { const o = P.length / 3; for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) { const p = [0, 0, 0]; p[a] = Math.tan((2 * i / n - 1) * Math.PI / 4); p[b] = Math.tan((2 * j / n - 1) * Math.PI / 4); p[d] = s; P.push(...v.e(p)); } for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const k = o + i * (n + 1) + j; D.push(k, k + 1, k + n + 1, k + 1, k + n + 2, k + n + 1); } } return { P: new Float32Array(P), D: new Uint16Array(D) }; })();
/* x, z, Größe, Höhe zu Breite */
const STEINE = [[52, -30, 9, .62], [64, -21, 5, .6], [43, -42, 6, .55], [47, 27, 6.5, .55], [35, 37, 4.2, .6], [58, 22, 3.6, .6], [2, 62, 7.5, .5], [-14, 57, 4.4, .55], [70, 8, 7, .6], [-70, 78, 8, .55], [96, -42, 12, .6], [108, -20, 7, .6], [-88, -34, 11, .6], [-76, -46, 6, .6], [66, -78, 12, .55]];
const oK = vao(pK, kugel.P, kugel.D, [["a", 3]]), nK = viele(pK, oK, STEINE.filter(([x, z]) => boden(x, z) > -12).flatMap(([x, z, g, f]) => [x, boden(x, z) + g * f * .22, z, g, f, zu() * 6.3, zu(), zu()]));
/* Gras in Büscheln am Rand, Farne dahinter */
const FREI = (x, z) => x > -66 && x < 38 && z > -27 && z < 30, GRAS = [], LAUB = [], FARN = [];
for (let n = 0, g = 0; g < 125 && n < 4000; n++) { const w = zu() * 6.283, r = 32 + 150 * Math.pow(zu(), 1.25), x = Math.cos(w) * r - 6, z = Math.sin(w) * r, d = ufer(x, z); if (FREI(x, z) || d > -2.5 && d < BREIT + 1 || Math.sin(x * .06 + 2) * Math.sin(z * .07 + 1) < -.25 + .5 * (zu() - .5)) continue; g++; const h = mi(6, 17, zu()) * mi(.8, 1.25, auf(50, 130, r)), m = 12 + zu() * 14 | 0, f = zu(); for (let i = 0; i < m; i++) { const a = zu() * 6.283, q = Math.sqrt(zu()) * 2.6, gx = x + Math.cos(a) * q, gz = z + Math.sin(a) * q, l = .15 + 1.0 * zu(); GRAS.push(gx, boden(gx, gz) - .2, gz, h * mi(.45, 1.1, zu()), Math.cos(a + zu() - .5) * l, Math.sin(a + zu() - .5) * l, klemm(f * .7 + zu() * .4, 0, 1), mi(.12, .27, zu())); } }
for (const [x, z, g] of [[-84, -50, 30], [-60, -92, 32], [46, -90, 27], [-112, 14, 36], [-96, 66, 30], [-6, -108, 42], [128, -58, 34], [-128, -62, 40], [118, 62, 34]]) { if (boden(x, z) < PEGEL) continue; const m = 10, o = zu() * 6; for (let i = 0; i < m; i++) FARN.push(x, boden(x, z), z, g * mi(.75, 1.1, zu()), o + i / m * 6.283 + zu() * .4, mi(.85, 1.6, zu()), zu(), mi(.75, 1.15, zu())); }
for (let n = 0; LAUB.length < 280 * 8 && n < 5000; n++) { const w = zu() * 6.283, r = 125 * Math.sqrt(zu()), x = Math.cos(w) * r - 6, z = Math.sin(w) * r, d = ufer(x, z); if (d > -4 && d < BREIT + 3) continue; const weg = Math.abs(z) < 15 && x > -60 && x < 40; if (weg && zu() < .5) continue; LAUB.push(x, boden(x, z), z, mi(2.2, 3.5, zu()), zu() * 6.283, weg ? mi(.2, .55, zu()) : mi(.3, 1.3, zu()), zu(), 0); }
const oG = vao(pG, new Float32Array([-1, 0, 1, 0, -.9, .5, .9, .5, 0, 1]), new Uint16Array([0, 1, 2, 1, 3, 2, 2, 3, 4]), [["a", 2]]), nG = viele(pG, oG, GRAS);
const streif = (n, m, von) => { const P = [], D = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) P.push(2 * j / m - 1, mi(von, 1, i / n)); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j; D.push(a, a + 1, a + m + 1, a + 1, a + m + 2, a + m + 1); } return { P: new Float32Array(P), D: new Uint16Array(D) }; };
const sF = streif(12, 2, 0), oF = vao(pF, sF.P, sF.D, [["a", 2]]), nF = viele(pF, oF, FARN), sL = streif(4, 2, -1), oL = vao(pL, sL.P, sL.D, [["a", 2]]), nL = viele(pL, oL, LAUB);
Buehne.dreiecke = gel.D.length / 3 + gel.W.length / 3 + nK * kugel.D.length / 3 + nG * 3 + nF * sF.D.length / 3 + nL * sL.D.length / 3;

/* ---------- Kamera ---------- */
const K = { w: .30, e: .13, r: 262, zw: .30, ze: .13, zr: 262, m: [0, 14, 0], fov: .26, ziel: "tier" }; Buehne.K = K;
let tempo = 1; const ringe = new Float32Array(16), vor = [0, 1, 2, 3].map(() => null), fuss = new Float32Array(16), wirbel = new Float32Array(15); let ringzeit = 0;
/* Wo sind Pfoten und Wirbel? Aus den gerechneten Knochen, sonst geschätzt */
const messe = (h, dt) => { const G = B.letzte && B.letzte.P ? B.letzte : null, cd = Math.cos(h.dreh || 0), sd = -Math.sin(h.dreh || 0); ringzeit += dt;
  for (let i = 0; i < 4; i++) { const f = h.pfoten[i], p = G ? v.p(G.P[16 + 4 * i], [0, -.9, 0]) : [f.x, f.y, f.z], b = boden(p[0], p[2]), hoch = Math.max(0, p[1] - b); fuss.set([p[0], p[1], p[2], Math.exp(-hoch * .45)], i * 4); const a = vor[i], ge = a && dt > 0 ? Math.min(40, Math.hypot(p[0] - a[0], p[1] - a[1], p[2] - a[2]) / dt) : 0; vor[i] = p; const nass = b < PEGEL ? auf(PEGEL + 1.6, PEGEL - .4, p[1]) : 0, soll = nass * (.10 + Math.min(1, ge / 14)), k = ringe[i * 4 + 2]; if (nass > .02) { ringe[i * 4] = p[0]; ringe[i * 4 + 1] = p[2]; } ringe[i * 4 + 2] = k + (soll - k) * (1 - Math.exp(-dt * (soll > k ? 9 : 1.6))); ringe[i * 4 + 3] = ringzeit * 7 + i * 1.7; }
  for (let i = 0; i < 5; i++) wirbel.set(G ? G.P[i] : [h.x + cd * (i * 8 - 4), 17 + i * 1.2 + (h.y || 0), h.z + sd * (i * 8 - 4)], i * 3); };
const zeichne = dt => {
  const h = L.weiter(dt * tempo), W = c.width, H = c.height, a = W / H; messe(h, dt * tempo); const f = 1 - Math.exp(-dt * 6), nah = K.ziel === "kopf", fm = 1 - Math.exp(-dt * (nah ? 6 : 3)); K.w += (K.zw - K.w) * f; K.e += (K.ze - K.e) * f; K.r += (K.zr * (nah ? 1 : 1 + Math.max(0, wirbel[13] - 30) * .012) - K.r) * f;
  const P = i => [wirbel[i * 3], wirbel[i * 3 + 1], wirbel[i * 3 + 2]], mitte = v.mi(P(0), P(4), .42), kopf = P(4), kd = (h.dreh || 0) + (h.kd || 0); const zi = nah ? v.p(kopf, [Math.cos(kd) * 3.5, -.3, -Math.sin(kd) * 3.5]) : [mitte[0], Math.max(mi(13.5, mitte[1], .35) + Math.max(0, 262 - K.zr) * .012, kopf[1] * .56, (KOPF.hoch || 0) > 52 ? kopf[1] + (KOPF.hoch - KOPF.gelenke.kopf[1]) - KOPF.hoch * .52 : 0), mitte[2]]; K.m = v.mi(K.m, zi, fm);
  const fov = K.fov * (a < 1.35 ? Math.min(2.4, 1.35 / a) : 1), t = Math.tan(fov / 2); const o = v.p(K.m, [Math.sin(K.w) * Math.cos(K.e), Math.sin(K.e), Math.cos(K.w) * Math.cos(K.e)], K.r); /* nie unter Boden oder Wasser */ o[1] = Math.max(o[1], Math.max(boden(o[0], o[2]), PEGEL) + 7);
  const V = M.blick(o, K.m), VP = M.mal(M.linse(fov, a, 8, 1500), V), sf = B.sf || [1.75, 1.66, 1.52]; const an = (p, uL) => { gl.useProgram(p.p); const u = p.u, m3 = (n, x) => u[n] && gl.uniform3fv(u[n], x); if (u.V) gl.uniformMatrix4fv(u.V, false, VP); if (u.uL) gl.uniformMatrix4fv(u.uL, false, uL); if (u.uS) gl.uniform1i(u.uS, 1); if (u.uB) gl.uniform1i(u.uB, 2); m3("uSonne", B.sonne); m3("uSF", sf); m3("A", o); m3("Z", K.m); m3("Kp[0]", wirbel); if (u.T) gl.uniform1f(u.T, h.zeit || 0); if (u["F[0]"]) gl.uniform4fv(u["F[0]"], fuss); if (u["R[0]"]) gl.uniform4fv(u["R[0]"], ringe); };
  const netz = (ob, n, i) => { gl.bindVertexArray(ob); i ? gl.drawElementsInstanced(gl.TRIANGLES, n, gl.UNSIGNED_SHORT, 0, i) : gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_SHORT, 0); }; let licht, tS;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  B.zeichne(h, { V: VP, auge: o }, { fb: null, w: W, h: H, vorher(uL, t1) { licht = uL; tS = t1;
    gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, tB); gl.activeTexture(gl.TEXTURE0);
    gl.enable(gl.DEPTH_TEST); an(pB, uL); netz(oB, gel.D.length); an(pK, uL); netz(oK, kugel.D.length, nK); an(pL, uL); netz(oL, sL.D.length, nL); an(pG, uL); netz(oG, 9, nG); an(pF, uL); netz(oF, sF.D.length, nF);
    /* Wald zuletzt, nur wo noch nichts steht */ an(pW, uL); gl.depthFunc(gl.LEQUAL); gl.uniform3f(pW.u.X, V[0], V[4], V[8]); gl.uniform3f(pW.u.Y, V[1], V[5], V[9]); gl.uniform3f(pW.u.F, -V[2], -V[6], -V[10]); gl.uniform2f(pW.u.K, t * a, t); gl.bindVertexArray(oW); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthFunc(gl.LESS); gl.bindVertexArray(null); } });
  /* Wasser nach dem Tier: durchscheinend, so sieht man die Pfoten darin */
  if (licht) { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(false); gl.disable(gl.CULL_FACE); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tS); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); an(pA, licht); netz(oA, gel.W.length); gl.disable(gl.BLEND); gl.depthMask(true); gl.depthFunc(gl.LESS); gl.bindVertexArray(null); gl.activeTexture(gl.TEXTURE0); }
  return h; };
Buehne.zeichne = zeichne; Buehne.tempo = x => tempo = x;
/* Größe und Güte: wird es zu langsam, zuerst weniger Bildpunkte, dann weniger Fell */
let guete = 1; const mass = () => { const p = film ? 1 : Math.min(2, devicePixelRatio || 1) * guete, w = Math.round(c.clientWidth * p), h = Math.round(c.clientHeight * p); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } }; addEventListener("resize", mass); mass(); Buehne.mass = mass;

/* ---------- Bedienung ---------- */
const kreis = z => { K.zw = K.w + Math.atan2(Math.sin(z - K.w), Math.cos(z - K.w)); };
/* hohe Geweihe sollen ganz ins Bild */ const GROSS = Math.max(1, (KOPF.hoch || 0) / 52);
const SICHT = { seite: ["Von der Seite", .12, .11, 262], vorn: ["Von vorn", Math.PI / 2 - .30, .12, 230], hinten: ["Von hinten", -Math.PI / 2 - .35, .20, 262], oben: ["Von oben", .10, 1.25, 280], gesicht: ["Gesicht ganz nah", Math.PI / 2 - .60, .06, 92] };
const sicht = Buehne.sicht = n => { const [, w, e, r] = SICHT[n]; K.ziel = n === "gesicht" ? "kopf" : "tier"; kreis((L.H.dreh || 0) + (n === "gesicht" ? L.H.kd || 0 : 0) + w); K.ze = e; K.zr = n === "gesicht" ? r : r * GROSS; };
if (film) { Buehne.fertig = true; return; }
const knopf = (w, t, f) => { const b = document.createElement("button"); b.textContent = t; b.onclick = () => f(b); $(w).append(b); return b; };
for (const [n, t] of L.taten) knopf("taten", t, () => L.tu(n));
if (SCHWIMMT && !WAL) knopf("sicht", SEE ? "An Land" : "Ins Wasser", () => { location.hash = ART + (SEE ? "" : "~wasser"); });
/* Auswahl der Art, wenn mehrere gepackt sind */
if ((window.SAEUGER_LISTE || []).length > 1) { const s = document.createElement("select"); s.id = "tierart"; s.setAttribute("aria-label", "Tierart"); for (const a of window.SAEUGER_LISTE) s.add(new Option(a.name, a.id, false, a.id === ART)); s.onchange = () => { location.hash = s.value; }; document.body.append(s); }
let umlauf = false; for (const n in SICHT) knopf("sicht", SICHT[n][0], () => { sicht(n); umlauf = false; bU.setAttribute("aria-pressed", false); });
const bU = knopf("sicht", "Rundherum", b => { umlauf = !umlauf; if (umlauf && K.ziel === "tier") K.ze = Math.min(K.ze, .5); b.setAttribute("aria-pressed", umlauf); }), bZ = knopf("sicht", "Zeitlupe", b => { tempo = tempo === 1 ? .2 : 1; b.setAttribute("aria-pressed", tempo !== 1); }); bU.setAttribute("aria-pressed", false); bZ.setAttribute("aria-pressed", false);
const fi = new Map(), NAH = 60, WEITW = 360; let ab = 0; c.onpointerdown = e => { fi.set(e.pointerId, [e.clientX, e.clientY]); c.setPointerCapture(e.pointerId); }; c.onpointerup = c.onpointercancel = e => { fi.delete(e.pointerId); ab = 0; };
c.onpointermove = e => { const a = fi.get(e.pointerId); if (!a) return; if (fi.size === 1) { K.zw -= (e.clientX - a[0]) * .009; K.ze = klemm(K.ze + (e.clientY - a[1]) * .007, -.02, 1.45); } fi.set(e.pointerId, [e.clientX, e.clientY]); if (fi.size === 2) { const [p, r] = [...fi.values()], d = Math.hypot(p[0] - r[0], p[1] - r[1]); if (ab && d) K.zr = klemm(K.zr * ab / d, NAH, WEITW); ab = d; } };
c.addEventListener("wheel", e => { e.preventDefault(); K.zr = klemm(K.zr * Math.exp(e.deltaY * .001), NAH, WEITW); }, { passive: false });
let alt = performance.now(), n = 0, sum = 0, seit = 0; const lauf = t => { const roh = Math.max(0, t - alt), dt = Math.min(.05, roh / 1000); alt = t; if (umlauf) K.zw += dt * .5; zeichne(dt); n++; sum += roh; seit++;
  if (sum > 1000) { const fps = n * 1000 / sum; $("mess").textContent = Math.round(fps) + " Bilder/s"; if (seit > 90 && fps < 50) { if (guete > .55) { guete *= .82; mass(); } else B.dichte = Math.max(.45, B.dichte * .85); seit = 0; } n = sum = 0; } requestAnimationFrame(lauf); };
Buehne.fertig = true; requestAnimationFrame(lauf);
})().catch(e => { document.getElementById("fehler").textContent = "Das hat nicht geklappt: " + e.message; throw e; });

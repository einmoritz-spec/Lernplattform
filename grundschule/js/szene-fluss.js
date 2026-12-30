/* Fluss der Startseite: ein klarer, steiniger kleiner Fluss aus der Nähe. Wir stehen fast auf Wasserhöhe, unter der Wasserlinie (st.wl) schaut man hinein.
   Ufer, Steine, Bett und Bäume sind als räumliche Szene gerechnet (tools/fluss, bilder/fluss): je Format und Jahreszeit ein Farbbild (oben Licht vom Himmel, darunter Licht der Sonne),
   eine Lage (Deckung, unter Wasser, Entfernung) und ein Spiegelbild.
   Damit nichts ruckelt: Das Land malt die Grafikkarte einmal (.sz-fu, steht dann still). Bewegt wird nur ein zweites Bild über der Wasserfläche. Wellen und Lichtnetz liegen fertig in einer kleinen Kachel (wellen),
   Schaum und Tempo um die Steine in einem kleinen Bild (strom), das Bild für Bild nur noch gelesen wird.
   Maße: SzGrund.fluss (szene-grund.js). Einhängen: szene.js ruft bilder(), dann fertig(), je Bild bild() */
window.SzFluss = (() => {
"use strict";
const { mix, klemm } = Szene, F = SzGrund.fluss;

const VS = `#version 300 es
void main(){ gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.); }`;
const FS = `#version 300 es
precision highp float; precision highp int; out vec4 aus;
uniform sampler2D farbe,lage,spiegel,wellen,strom; uniform vec2 R,Bild,Los,Ecke; uniform int art; uniform float q,mass,f,yh,wl,auge,T,tief,nacht,winter,sonneAn,held,ende,trueb,feld;
uniform vec3 himmelL,sonneL,oben,mitte,hor,schein,wasser,grund; uniform vec4 steine[16]; uniform vec2 sonneXY;
float hs(vec2 p){ uvec2 u=uvec2(ivec2(p)+ivec2(32768)); u=u*uvec2(1597334673u,3812015801u); uint n=(u.x^u.y)*1597334673u; return float(n>>8)*(1./16777216.); }
float n2(vec2 p){ vec2 i=floor(p),g=p-i; g=g*g*g*(g*(g*6.-15.)+10.); return mix(mix(hs(i),hs(i+vec2(1,0)),g.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),g.x),g.y); }
float fb(vec2 p){ return .53*n2(p)+.27*n2(p*2.03+7.3)+.14*n2(p*4.1+3.1)+.06*n2(p*8.3+1.7); }
vec3 lin(vec3 c){ return c*c*(c*.305306+.682171)+c*.012522878; }
vec3 srgb(vec3 c){ return mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c)); }
vec2 uvB(vec2 p){ return vec2(p.x/Bild.x,p.y/Bild.y); }
vec3 bildF(vec2 p){ vec2 u=clamp(uvB(p),vec2(.001),vec2(.999)); float l=max(0.,log2(float(textureSize(farbe,0).x)/(Bild.x*mass*q))); return lin(textureLod(farbe,vec2(u.x,u.y*.5),l).rgb)*himmelL+lin(textureLod(farbe,vec2(u.x,.5+u.y*.5),l).rgb)*1.6667*sonneL; }
vec3 lageB(vec2 p){ return texture(lage,clamp(uvB(p),vec2(.002),vec2(.998))).rgb; }
float weit(float b){ return pow(130.,b); }
vec3 himmel(float e){ return e<.3?mix(hor,mitte,smoothstep(0.,.3,e)):mix(mitte,oben,smoothstep(.3,1.,e)); }
/* Strömung: nach rechts und auf uns zu, um die Steine herum schneller, hinter ihnen ruhig */
/* Wellen: zwei Züge derselben Kachel, verschieden schnell. Die Mipmaps glätten die Ferne von selbst */
vec2 neigung(vec2 o,float t){ return (texture(wellen,vec2(o.x*.42-t*.105,o.y*.62+t*.03)).rg-.5)*1.25+(texture(wellen,vec2(o.x*1.05-t*.36,o.y*1.7-t*.05)+.37).rg-.5)*.85; }
/* Lichtnetz am Grund */
float netz(vec2 p,float t){ return min(texture(wellen,p*.55+vec2(-t*.045,t*.018)).b,texture(wellen,p*.47+vec2(-t*.02,-t*.027)+.41).b)*2.1; }
void main(){
  vec2 pc=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/q+Ecke; vec2 p=(pc-Los)/mass; float t=T;
  vec3 L=lageB(p); if(art==1&&L.g<.004){ aus=vec4(0.); return; } float D=weit(L.b); vec3 c; float a=L.r;
  /* Wasserlinie an der Scheibe schwappt ganz leicht */
  float lin0=wl+(sin(p.x*.021+t*.9)*.9+sin(p.x*.047-t*1.35)*.6+(n2(vec2(p.x*.03-t*.6,t*.25))-.5)*3.2);
  vec2 blick=vec2((p.x-Bild.x*.5)/f,(p.y-yh)/f);   // je Meter Entfernung: seitlich, nach unten
  vec3 land=vec3(0.); if(art==0){ land=bildF(p); float dunst=1.-exp(-max(D-9.,0.)*.0105); land=mix(land,mix(lin(hor),lin(mitte),.55)*.96,dunst*(1.-L.g)*.66); }
  float u=L.g; vec3 nassF=vec3(0.); 
  if(u>.004){
    vec3 licht=himmelL*.75+sonneL*.35, tief3=lin(wasser)*licht;
    if(p.y<lin0){
      /* Oberfläche von oben gesehen */
      float Yo=min(auge/max(blick.y,.0004),90.); vec2 o=vec2(blick.x*Yo,Yo); float fern=smoothstep(4.,22.,Yo), fs=Yo*Yo/(f*auge*mass*q);
      vec2 sr=texture(strom,uvB(p)).rg; float sch=sr.r*1.6, schnell=.55+sr.g*2.; vec2 n=neigung(o,t)*.42*(schnell+.2)*mix(1.,.6,fern);
      /* Brechung: der Grund verschiebt sich mit den Wellen */
      float weg=max(D-Yo,.02); vec2 vp=p+vec2(n.x*1.3,n.y*.55)*min(weg,1.2)*f/D*.55; vec3 L2=lageB(vp); if(L2.g<.6||vp.y<yh+1.){ vp=p; L2=L; } float D2=weit(L2.b), weg2=max(D2-Yo,.02)*.55; float Yg=min((auge+.22)/max(blick.y,.0004),60.); vec2 g2=vec2(blick.x*Yg,Yg)+n*.3;
      vec3 bett=bildF(vp); bett*=1.+sonneL*1.15*(netz(g2,t)-.35)*exp(-weg2*.5)*(1.-fern); vec3 zehr=exp(-weg2*vec3(1.05,.52,.62)*trueb); vec3 innen=bett*zehr+tief3*(1.-zehr);
      /* Spiegelung */
      float cs=clamp(blick.y/sqrt(1.+blick.y*blick.y)+abs(n.y)*.55,0.,1.), F0=.02+.98*pow(1.-cs,5.); F0=clamp(F0,0.,.86);
      vec2 sp=vec2(p.x+n.x*f*.32,Bild.y-p.y-n.y*f*.42-abs(n.y)*f*.12); sp.y=min(sp.y,Bild.y-yh-1.); vec4 r=vec4(0.); float sg=5.+16.*smoothstep(0.,.12,fs)+9.*schnell, gw=0.; for(int i=-2;i<=2;i++){ float k=float(i)*.9, g=exp(-k*k*.5); vec4 z=textureLod(spiegel,clamp(uvB(vec2(sp.x+k*.7,min(sp.y+k*sg,Bild.y-p.y-1.))),vec2(.002),vec2(.998)),1.8); r+=vec4(z.rgb*z.a,z.a)*g; gw+=g; } r/=gw; r.rgb/=max(r.a,.001); vec3 him=lin(himmel(clamp((Bild.y-yh-sp.y)/f*1.5+.03,0.,1.)));
      vec3 rf=mix(him,lin(r.rgb)*(himmelL*.62+sonneL*.52),r.a); c=mix(innen,rf,F0);
      /* Glitzern der Sonne */
      vec2 gw2=texture(wellen,vec2(o.x*1.9-t*.42,o.y*2.6+t*.06)).rg-.5; float dx=(p.x-sonneXY.x)/f*(3.2-1.4*tief)+gw2.x*.9, gl=exp(-dx*dx*3.)*(smoothstep(.10,.30,gw2.y+n.y*1.5)*.9+.05); c+=lin(schein)*gl*sonneAn*(.75+1.8*tief);
      /* Schaum */
      float ko=texture(wellen,vec2(o.x*.55-t*.13,o.y*.8)).a*.55+texture(wellen,vec2(o.x*2.3-t*.3,o.y*2.9)).a*.45; sch=clamp(sch,0.,1.3)*smoothstep(.40,.70,ko+sch*.16); c=mix(c,(himmelL*.85+sonneL*.55)*vec3(.93,.96,.98),clamp(sch,0.,1.)*.82);
      /* feiner nasser Saum am Ufer */
    } else {
      /* unter Wasser: durch die Scheibe */
      float ty=p.y-lin0, h=ty*3./f; vec2 wk=vec2(sin(p.y*.05+t*1.1)+sin(p.y*.11-t*.8),cos(p.x*.04+t*.9))*.55; vec2 vp=p+wk; vec3 L2=lageB(vp); if(L2.g<.6){ vp=p; L2=L; } float D2=weit(L2.b), weg=max(D2-2.6,.05); float Yg=(auge+.34)/blick.y; vec2 g2=vec2(blick.x*Yg,Yg*.42); float td=max(0.,(vp.y-yh)/f*D2-auge);
      vec3 bett=bildF(vp); float ne=netz(g2,t); bett*=.92+(himmelL*.10+sonneL*1.15)*(ne-.30)*exp(-td*1.1)*exp(-weg*.12); vec3 zehr=exp(-weg*vec3(.50,.245,.29)*trueb); 
      vec3 innen=tief3*(1.35-.45*smoothstep(0.,.5,h)); c=bett*zehr*1.06+innen*(1.-zehr);
      /* Lichtstreifen von oben, Schwebteilchen */
      float st=n2(vec2((p.x+ty*.45)*.014-t*.05,t*.12))*.6+n2(vec2((p.x+ty*.45)*.037+t*.03,3.+t*.1))*.4; c+=sonneL*lin(wasser)*smoothstep(.42,.85,st)*exp(-h*3.2)*.5;
      for(int i=0;i<2;i++){ float k=float(i); vec2 z=vec2(p.x*(.030+.018*k)-t*(.55+.4*k),p.y*(.034+.02*k)+sin(t*.3+k)*.4); vec2 ze=floor(z); float w=hs(ze+k*37.); vec2 m=z-ze-vec2(.2+.6*w,.2+.6*hs(ze+91.)); float r=length(m)/(.030+.018*k); c+=licht*.16*step(.80,w)*exp(-r*r*2.); }
      /* Unterseite der Oberfläche und heller Saum genau an der Linie */
      float band=exp(-ty*.16); c=mix(c,tief3*1.5+lin(hor)*.10,band*.42); float sil=exp(-pow((ty-3.2-sin(p.x*.03+t)*1.2)*.55,2.)); c+=(himmelL*.20+sonneL*.10)*sil*.55; 
    }
    { float k=exp(-pow((p.y-lin0)*.95,2.)); c=mix(c,(himmelL*.62+sonneL*.25)*vec3(.80,.92,.93),k*.55); }
    nassF=c;
  }
  c=art==1?nassF:mix(land,nassF,smoothstep(.0,1.,u)); a=max(a,u);
  c=srgb(c); c+=(hs(gl_FragCoord.xy)-.5)/255.;
  /* Handy: läuft unten in die ruhige Fläche aus */
  if(held>0.) { float e=smoothstep(0.,1.,(pc.y-held)/(ende-held)); c=mix(c,grund,e); a=max(a,e); }
  if(art==1) a=smoothstep(0.,1.,u);
  aus=vec4(clamp(c,0.,1.)*a,a);
}`;

/* einmal je Maß: Schaum (r) und Tempo (g) um die Steine */
const FV = `#version 300 es
precision highp float; out vec4 aus; uniform vec2 Bild,G; uniform float f,yh,auge; uniform vec4 steine[16];
void main(){ vec2 p=vec2(gl_FragCoord.x,gl_FragCoord.y)/G*Bild; float Yo=min(auge/max((p.y-yh)/f,.0004),90.); vec2 o=vec2((p.x-Bild.x*.5)/f*Yo,Yo); float sch=0.,schnell=0.;
  for(int i=0;i<16;i++){ vec4 s=steine[i]; if(s.z<=0.) continue; vec2 d=(o-s.xy)/s.z; float r=length(d*vec2(1.,1.25)); float vor=exp(-pow((r-1.05)*5.5,2.))*smoothstep(.5,-.9,d.x); float lauf=smoothstep(.4,1.2,d.x)*exp(-d.x*.42)*exp(-pow((abs(d.y)-.85-.10*d.x)*2.6,2.)); float hinten=smoothstep(.2,.9,d.x)*exp(-d.x*.75)*exp(-d.y*d.y*1.6); sch+=s.w*(vor*.95+lauf*.85+hinten*.35); schnell+=s.w*(lauf*1.3+vor*.6); }
  aus=vec4(clamp(sch/1.6,0.,1.),clamp(schnell*.5,0.,1.),0.,1.); }`;
/* Lage auspacken: Deckung, unter Wasser, Entfernung in eine Textur, dann reicht je Bildpunkt ein Griff */
const FL = `#version 300 es
precision highp float; out vec4 aus; uniform sampler2D roh; uniform vec2 G;
void main(){ vec2 u=clamp(gl_FragCoord.xy/G,vec2(.002),vec2(.998)); vec2 h=vec2(u.x*.5,(2.+u.y)/3.); aus=vec4(texture(roh,vec2(u.x,u.y*2./3.)).r,texture(roh,h).r,texture(roh,h+vec2(.5,0.)).r,1.); }`;
/* Kachel 512: rg Neigung der Wellen, b Lichtnetz, a feines Rauschen. Nahtlos, einmal gerechnet */
const FW = `#version 300 es
precision highp float; precision highp int; out vec4 aus;
float hs(vec2 p,float n){ p=mod(p,n); uvec2 u=uvec2(p)+uvec2(uint(n)*17u,91u); u=u*uvec2(1597334673u,3812015801u); uint k=(u.x^u.y)*1597334673u; k^=k>>15; return float((k*2246822519u)>>8)*(1./16777216.); }
float r2(vec2 u,float n){ vec2 p=u*n,i=floor(p),g=p-i; g=g*g*g*(g*(g*6.-15.)+10.); return mix(mix(hs(i,n),hs(i+vec2(1,0),n),g.x),mix(hs(i+vec2(0,1),n),hs(i+vec2(1,1),n),g.x),g.y); }
float fw(vec2 u,float n){ return .5*r2(u,n)+.26*r2(u+.13,n*2.)+.15*r2(u+.37,n*4.)+.09*r2(u+.71,n*8.); }
float ho(vec2 u){ vec2 w=vec2(fw(u+.2,3.),fw(u+.6,3.))-.5; return fw(u+w*.22,5.); }
float zell(vec2 u,float n){ vec2 w=vec2(fw(u+.31,4.),fw(u+.77,4.))-.5; vec2 p=(u+w*.16)*n,i=floor(p),g=p-i; float a=9.,b=9.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 c=vec2(x,y); vec2 z=c+vec2(hs(i+c,n),hs(i+c+n*3.+vec2(0.,1.),n*1.))*.8+.1-g; float d=length(z); if(d<a){ b=a; a=d; } else b=min(b,d); } return b-a; }
void main(){ vec2 u=gl_FragCoord.xy/512.; float e=1.5/512.; float h=ho(u); vec2 n=vec2(h-ho(u+vec2(e,0.)),h-ho(u+vec2(0.,e)))/e*.16; aus=vec4(clamp(n+.5,0.,1.),pow(1.-clamp(zell(u,7.)*1.5,0.,1.),4.),fw(u,32.)); }`;
let wa = null, wp = null, weltT = null, strom = null;
let el = null, gl = null, pr = null, U = new Map(), werte = null, letzt = 0, fein = 1, kaputt = false, dt0 = 0, lahm = 0, tex = {}, warte = null;
const geholt = new Map();
/* Bilder dieser Jahreszeit und dieses Formats. true: da (oder aufgegeben), false: laden noch */
function bilder(st, dann) {
  const n = F.format(st).id + "-" + st.jahr, da = geholt.get(n); warte = n; if (da) return da.fertig;
  const e = { fertig: false }; geholt.set(n, e); const hol = async a => { const i = new Image(); i.src = `${BILDORT}bilder/fluss/${n}-${a}?${F.STAND}`; await i.decode(); return createImageBitmap(i, { premultiplyAlpha: "none", colorSpaceConversion: "none" }); }, zu = ok => { if (e.fertig) return; e.fertig = true; e.ok = ok; if (!ok) setTimeout(() => geholt.delete(n), 60000); if (warte === n) dann(); };
  Promise.all(["farbe.webp", "lage.webp", "spiegel.webp"].map(hol)).then(B => { [e.farbe, e.lage, e.spiegel] = B; zu(true); }, () => zu(false)); setTimeout(() => zu(false), 15000); return false;
}
function programm(fs) {
  const teil = (a, t) => { const s = gl.createShader(a); gl.shaderSource(s, t); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error("Fluss:", gl.getShaderInfoLog(s)); return s; }, p = gl.createProgram();
  gl.attachShader(p, teil(gl.VERTEX_SHADER, VS)); gl.attachShader(p, teil(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p); return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
}
/* malt fs einmal in eine Textur */
function vorab(fs, b, h, kachel, werteV, roh) {
  const p = programm(fs), t = gl.createTexture(), r = gl.createFramebuffer(); if (!p) return null; gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, b, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.bindFramebuffer(gl.FRAMEBUFFER, r); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.viewport(0, 0, b, h); gl.useProgram(p); const q = pr, u = U; pr = p; U = new Map(); for (const n in werteV) setze(n, werteV[n]); if (roh) lege("roh", 6, roh); gl.disable(gl.BLEND); gl.drawArrays(gl.TRIANGLES, 0, 3); pr = q; U = u; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(r); gl.deleteProgram(p); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, kachel ? gl.REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, kachel ? gl.REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, kachel ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); if (kachel) { gl.generateMipmap(gl.TEXTURE_2D); }
  gl.useProgram(pr); return t;
}
function grafik() {
  if (gl || kaputt) return !!gl; el = document.createElement("canvas"); el.className = "sz-fu"; wa = document.createElement("canvas"); wa.className = "sz-fu"; gl = wa.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power" }); if (!gl) { kaputt = true; el = wa = null; return false; }
  pr = programm(FS); if (!pr) { gl = null; kaputt = true; el = wa = null; return false; } U = new Map(); tex = {}; strom = null; weltT = vorab(FW, 512, 512, true, {}); gl.useProgram(pr);
  wa.addEventListener("webglcontextlost", e => { e.preventDefault(); el.remove(); wa.remove(); el = wa = gl = pr = null; tex = {}; if (werte) setTimeout(() => werte && Szene.zeichne(), 400); }, { once: true }); return true;
}
const setze = (n, v) => { if (!U.has(n)) U.set(n, gl.getUniformLocation(pr, n)); const o = U.get(n); if (o === null) return; Array.isArray(v) ? v.length > 4 ? gl.uniform4fv(o, v) : v.length === 2 ? gl.uniform2f(o, ...v) : gl.uniform3f(o, ...v) : gl.uniform1f(o, v); };
const lege = (n, i, t) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(gl.getUniformLocation(pr, n), i); };
function textur(n, i, b) {
  if (tex[n]?.b !== b) { if (tex[n]) gl.deleteTexture(tex[n].t); const t = gl.createTexture(), grau = n === "lage"; gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); grau ? gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, b) : gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, b); if (!grau) gl.generateMipmap(gl.TEXTURE_2D);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, grau ? gl.LINEAR : gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); tex[n] = { t, b }; if (grau) { tex[n].t = vorab(FL, b.width, Math.round(b.height * 2 / 3), false, { G: [b.width, Math.round(b.height * 2 / 3)] }, t); gl.deleteTexture(t); } }
  lege(n, i, tex[n].t);
}
const zuLin = v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; };
/* Licht der Tageszeit: Himmel (überall) und Sonne (mit Schatten). licht() aus szene-grund.js nennt die Farbe des Lands, hier wird sie aufgeteilt */
function lichter(st) {
  const h = st.h, l = h.licht, wi = st.jahr === "winter", mi = (l[0] + l[1] + l[2]) / 3, L = l.map(v => v ** 1.75), so = st.zeit ? klemm((h.H + 1.5) / 9) * (h.nacht ? 0 : 1) : 1, d = st.dunkel ? .55 : 1;
  const mond = st.g.sonne || !st.zeit ? 0 : h.nacht * st.mondhell * .085, warm = mix([1, 1, 1], [1.25, .78, .42], h.tief);
  return { himmelL: L.map((v, i) => v * (.98 - .16 * so) * (wi ? .92 : 1)), sonneL: L.map((v, i) => v * so * warm[i] * d * (wi ? .85 : 1) * (1 + .5 * h.tief) + mond * [.6, .78, 1.25][i]) };
}
/* Nach dem Land: Leinwand einhängen, Licht und Maße setzen, ein Bild malen */
function fertig(st) {
  const b = geholt.get(F.format(st).id + "-" + st.jahr); if (!b?.ok || !grafik()) { werte = null; el?.remove(); wa?.remove(); return; }
  const hi = document.getElementById("szHimmel"); if (!el.isConnected || !wa.isConnected) { const la = hi.querySelector(".sz-la"); hi.insertBefore(el, la); hi.insertBefore(wa, la); } el.style.width = st.breit + "px"; el.style.height = st.hoch + "px";
  const P = st.fluss, K = P.K, h = st.h, { himmelL, sonneL } = lichter(st), c = v => v.map(x => klemm(x / 255)), W = { fruehling: [104, 134, 112], sommer: [92, 126, 98], herbst: [118, 120, 82], winter: [98, 128, 134] }[st.jahr];
  gl.useProgram(pr); textur("farbe", 0, b.farbe); textur("lage", 1, b.lage); textur("spiegel", 2, b.spiegel);
  const S = K.steine.flatMap(([u, Y, g, s]) => [(u - .5) * K.W / K.f * Y, Y, g * .5, s]); while (S.length < 64) S.push(0, 0, 0, 0);
  werte = { Bild: [K.W, K.H], Los: [P.x0, P.y0], mass: P.k, f: K.f, yh: K.yh, wl: K.wl, auge: K.auge, tief: h.tief, nacht: h.nacht, winter: +(st.jahr === "winter"), sonneAn: !st.zeit ? 0 : st.g.sonne ? klemm((h.H + 1) / 4) : h.nacht * st.mondhell * .3, held: st.held ? st.held + P.aus[0] : 0, ende: st.held ? st.hoch - 6 : 1, trueb: { fruehling: 1.1, sommer: .95, herbst: 1.05, winter: .85 }[st.jahr],
    himmelL, sonneL, oben: c(h.farben[0]), mitte: c(h.farben[1]), hor: c(h.farben[2]), schein: st.zeit && !st.g.sonne ? [.80, .87, 1] : c(h.schein), wasser: c(W), grund: c(st.grund), steine: S, sonneXY: [(st.g.x - P.x0) / P.k, 0] };
  { const k = K.id || F.format(st).id; if (strom?.k !== k) { if (strom) gl.deleteTexture(strom.t); strom = { k, t: vorab(FV, 800, Math.round(800 * K.H / K.W), false, { G: [800, Math.round(800 * K.H / K.W)], Bild: werte.Bild, f: K.f, yh: K.yh, auge: K.auge, steine: S }) }; } } lege("wellen", 3, weltT); lege("strom", 4, strom.t);
  /* Land: einmal in voller Schärfe malen und auf die ruhige Leinwand übertragen */
  const d = Math.min(2, devicePixelRatio || 1); bb = st.breit; bh = st.hoch; el.width = Math.round(bb * d); el.height = Math.round(bh * d); wa.width = el.width; wa.height = el.height; werte.Ecke = [0, 0]; alle(d, 0); setze("T", 33.5); gl.drawArrays(gl.TRIANGLES, 0, 3); el.getContext("2d").drawImage(wa, 0, 0);
  /* Wasser: nur der Streifen vom Horizont bis unten */
  oben0 = Math.max(0, Math.floor(P.y0 + K.yh * P.k) - 2); wa.style.cssText = `width:${bb}px;height:${bh - oben0}px;top:${oben0}px;bottom:auto`; werte.Ecke = [0, oben0]; groesse(); male(performance.now()); st.flussBild = el;
}
let bb = 0, bh = 0, oben0 = 0;
function alle(q, art) { werte.q = q; werte.R = [wa.width, wa.height]; gl.viewport(0, 0, wa.width, wa.height); gl.disable(gl.BLEND); for (const n in werte) setze(n, werte[n]); gl.uniform1i(gl.getUniformLocation(pr, "art"), art); }
/* Das Wasser ist weich, dafür reichen 1,5 Punkte je CSS-Punkt. Höchstens 1,6 Millionen Punkte je Bild */
function groesse() { const h = bh - oben0, q = Math.min(1.5, devicePixelRatio || 1, Math.sqrt(1.6e6 / (bb * h))) * fein; wa.width = Math.round(bb * q); wa.height = Math.round(h * q); alle(wa.width / bb, 1); }
function male(t) { if (!gl || !werte) return; setze("T", Szene.bewegt() ? (t / 1000) % 3600 + 20 : 33.5); gl.drawArrays(gl.TRIANGLES, 0, 3); }
/* Je Bild. Auf langsamen Geräten wird das Wasser erst gröber, dann ruhiger */
function bild(t, B) {
  if (!B || !werte) return; const d = t - letzt; if (letzt && d < (lahm > 1 ? 95 : 30)) return; letzt = t;
  if (d < 400) { dt0 = dt0 * .92 + d * .08; if (dt0 > 62 && lahm < 3) { lahm++; dt0 = 34; fein = [1, .8, .66, .6][lahm]; groesse(); } } male(t);
}
function weg() { el?.remove(); wa?.remove(); werte = null; letzt = 0; warte = null; }
return { bilder, fertig, bild, weg, male };
})();

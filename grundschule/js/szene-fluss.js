/* Fluss der Startseite: ein klarer, steiniger kleiner Fluss aus der Nähe. Wir stehen fast auf Wasserhöhe, unter der Wasserlinie (st.wl) schaut man hinein.
   Ufer, Steine, Bett und Bäume sind als räumliche Szene gerechnet (tools/fluss, bilder/fluss): je Format und Jahreszeit ein Farbbild (oben Licht vom Himmel, darunter Licht der Sonne),
   eine Lage (R Deckung, G unter Wasser, B Entfernung) und ein Spiegelbild. Wasser, Wellen, Lichtnetze, Schaum und Tageszeit rechnet die Grafikkarte (WebGL 2) auf .sz-fu.
   Maße: SzGrund.fluss (szene-grund.js). Einhängen: szene.js ruft bilder(), dann fertig(), je Bild bild() */
window.SzFluss = (() => {
"use strict";
const { mix, klemm } = Szene, F = SzGrund.fluss;

const VS = `#version 300 es
void main(){ gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.); }`;
const FS = `#version 300 es
precision highp float; precision highp int; out vec4 aus;
uniform sampler2D farbe,lage,spiegel; uniform vec2 R,Bild,Los; uniform float q,mass,f,yh,wl,auge,T,tief,nacht,winter,sonneAn,held,ende,trueb,feld;
uniform vec3 himmelL,sonneL,oben,mitte,hor,schein,wasser,grund; uniform vec4 steine[16]; uniform vec2 sonneXY;
float hs(vec2 p){ uvec2 u=uvec2(ivec2(p)+ivec2(32768)); u=u*uvec2(1597334673u,3812015801u); uint n=(u.x^u.y)*1597334673u; return float(n>>8)*(1./16777216.); }
float n2(vec2 p){ vec2 i=floor(p),g=p-i; g=g*g*g*(g*(g*6.-15.)+10.); return mix(mix(hs(i),hs(i+vec2(1,0)),g.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),g.x),g.y); }
float fb(vec2 p){ return .53*n2(p)+.27*n2(p*2.03+7.3)+.14*n2(p*4.1+3.1)+.06*n2(p*8.3+1.7); }
vec3 lin(vec3 c){ return c*c*(c*.305306+.682171)+c*.012522878; }
vec3 srgb(vec3 c){ return mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c)); }
vec2 uvB(vec2 p){ return vec2(p.x/Bild.x,p.y/Bild.y); }
vec3 bildF(vec2 p){ vec2 u=clamp(uvB(p),vec2(.001),vec2(.999)); return lin(texture(farbe,vec2(u.x,u.y*.5)).rgb)*himmelL+lin(texture(farbe,vec2(u.x,.5+u.y*.5)).rgb)*1.6667*sonneL; }
vec3 lageB(vec2 p){ return texture(lage,clamp(uvB(p),vec2(.001),vec2(.999))).rgb; }
float weit(float b){ return pow(130.,b); }
vec3 himmel(float e){ return e<.3?mix(hor,mitte,smoothstep(0.,.3,e)):mix(mitte,oben,smoothstep(.3,1.,e)); }
/* Strömung: nach rechts und auf uns zu, um die Steine herum schneller, hinter ihnen ruhig */
float hoehe(vec2 p,float t){ vec2 s=vec2(p.x*1.05-t*.42,p.y*1.7+t*.10); vec2 w=vec2(fb(s*.9+3.),fb(s*.9+17.))*.9; float a=fb(s*2.3+w)*.62+fb(vec2(p.x*6.2-t*1.35,p.y*9.+w.x*2.))*.26+n2(vec2(p.x*17.-t*2.6,p.y*23.))*.10; return a; }
/* Lichtnetz am Grund */
float netz(vec2 p,float t){ vec2 a=p*5.2; float s=0.; for(int i=0;i<3;i++){ float k=float(i); vec2 g=a*(1.+k*.37)+vec2(sin(t*.55+k*2.1),cos(t*.47+k*1.3))*.9+vec2(-t*.35,0.); vec2 w=vec2(n2(g*1.3+k*9.),n2(g*1.3+31.+k*5.))*1.7; float v=abs(n2(g+w)-.5)*2.; s+=pow(1.-v,9.); } return s*.62; }
void main(){
  vec2 pc=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/q; vec2 p=(pc-Los)/mass; float t=T;
  vec3 L=lageB(p); float D=weit(L.b); vec3 c; float a=L.r;
  /* Wasserlinie an der Scheibe schwappt ganz leicht */
  float lin0=wl+(sin(p.x*.021+t*.9)*.9+sin(p.x*.047-t*1.35)*.6+(n2(vec2(p.x*.03-t*.6,t*.25))-.5)*3.2);
  vec2 blick=vec2((p.x-Bild.x*.5)/f,(p.y-yh)/f);   // je Meter Entfernung: seitlich, nach unten
  vec3 land=bildF(p); float dunst=1.-exp(-max(D-9.,0.)*.0105); land=mix(land,mix(lin(hor),lin(mitte),.35)*.92,dunst*(1.-L.g)*.75);
  float u=L.g; vec3 nassF=vec3(0.); 
  if(u>.004){
    vec3 licht=himmelL*.75+sonneL*.35, tief3=lin(wasser)*licht;
    if(p.y<lin0){
      /* Oberfläche von oben gesehen */
      float Yo=min(auge/max(blick.y,.0004),90.); vec2 o=vec2(blick.x*Yo,Yo); float fern=smoothstep(4.,22.,Yo), e=.012+Yo*.006;
      float schnell=.55, ruhe=1., sch=0.;
      for(int i=0;i<16;i++){ vec4 s=steine[i]; if(s.z<=0.) continue; vec2 d=(o-s.xy)/s.z; float r=length(d*vec2(1.,1.25)); float vor=exp(-pow((r-1.05)*5.5,2.))*smoothstep(.5,-.9,d.x); float lauf=smoothstep(.4,1.2,d.x)*exp(-d.x*.42)*exp(-pow((abs(d.y)-.85-.10*d.x)*2.6,2.)); float hinten=smoothstep(.2,.9,d.x)*exp(-d.x*.75)*exp(-d.y*d.y*1.6); sch+=s.w*(vor*.95+lauf*.85+hinten*.35); schnell+=s.w*(lauf*1.3+vor*.6); }
      float h0=hoehe(o,t),hx=hoehe(o+vec2(e,0.),t),hy=hoehe(o+vec2(0.,e),t); vec2 n=vec2(h0-hx,h0-hy)/e*.030*(schnell+.2); n*=mix(1.,.42,fern);
      /* Brechung: der Grund verschiebt sich mit den Wellen */
      float weg=max(D-Yo,.02); vec2 vp=p+vec2(n.x*1.3,n.y*.55)*min(weg,1.2)*f/D*.55; vec3 L2=lageB(vp); if(L2.g<.6||vp.y<yh+1.){ vp=p; L2=L; } float D2=weit(L2.b), weg2=max(D2-Yo,.02)*.55; vec2 g2=vec2((vp.x-Bild.x*.5)/f*D2,D2);
      vec3 bett=bildF(vp); bett*=1.+sonneL*1.15*(netz(g2,t)-.35)*exp(-weg2*.5)*(1.-fern); vec3 zehr=exp(-weg2*vec3(1.05,.52,.62)*trueb); vec3 innen=bett*zehr+tief3*(1.-zehr);
      /* Spiegelung */
      float cs=clamp(blick.y/sqrt(1.+blick.y*blick.y)+abs(n.y)*.55,0.,1.), F0=.02+.98*pow(1.-cs,5.); F0=clamp(F0,0.,.86);
      vec2 sp=vec2(p.x+n.x*f*.32,Bild.y-p.y-n.y*f*.42-abs(n.y)*f*.12); sp.y=min(sp.y,Bild.y-yh-1.); vec4 r=texture(spiegel,clamp(uvB(sp),vec2(.002),vec2(.998))); vec3 him=lin(himmel(clamp((Bild.y-yh-sp.y)/f*1.5+.03,0.,1.)));
      vec3 rf=mix(him,lin(r.rgb)*(himmelL*.62+sonneL*.52),r.a); c=mix(innen,rf,F0);
      /* Glitzern der Sonne */
      float gl=pow(max(0.,1.-length(vec2((p.x-sonneXY.x)/f*1.1+n.x*2.2,n.y*1.5-.10-tief*.02))*2.3),14.)*step(.52,n2(o*vec2(34.,42.)+t*vec2(-2.,1.3))); c+=lin(schein)*gl*sonneAn*(1.2+2.*tief);
      /* Schaum */
      float ko=fb(vec2(o.x*9.-t*2.1,o.y*13.))*.6+n2(vec2(o.x*38.-t*5.,o.y*46.))*.4; sch=clamp(sch,0.,1.3)*smoothstep(.40,.70,ko+sch*.16); c=mix(c,(himmelL*.85+sonneL*.55)*vec3(.93,.96,.98),clamp(sch,0.,1.)*.82);
      /* feiner nasser Saum am Ufer */
    } else {
      /* unter Wasser: durch die Scheibe */
      float ty=p.y-lin0, h=ty*3./f; vec2 wk=vec2(sin(p.y*.05+t*1.1)+sin(p.y*.11-t*.8),cos(p.x*.04+t*.9))*.55; vec2 vp=p+wk; vec3 L2=lageB(vp); if(L2.g<.6){ vp=p; L2=L; } float D2=weit(L2.b), weg=max(D2-2.6,.05); vec2 g2=vec2((vp.x-Bild.x*.5)/f*D2,D2); float td=max(0.,(vp.y-yh)/f*D2-auge);
      vec3 bett=bildF(vp); float ne=netz(g2+vec2(0.,td*.4),t); bett*=.92+(himmelL*.10+sonneL*1.5)*(ne-.30)*exp(-td*1.1)*exp(-weg*.12); vec3 zehr=exp(-weg*vec3(.50,.245,.29)*trueb); 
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
  c=mix(land,nassF,smoothstep(.0,1.,u)); a=max(a,u);
  c=srgb(c); c+=(hs(gl_FragCoord.xy)-.5)/255.;
  /* Handy: läuft unten in die ruhige Fläche aus */
  if(held>0.) { float e=smoothstep(0.,1.,(pc.y-held)/(ende-held)); c=mix(c,grund,e); a=max(a,e); }
  aus=vec4(clamp(c,0.,1.)*a,a);
}`;

let el = null, gl = null, pr = null, U = new Map(), werte = null, letzt = 0, fein = 1, kaputt = false, dt0 = 0, lahm = 0, tex = {}, warte = null;
const geholt = new Map();
/* Bilder dieser Jahreszeit und dieses Formats. true: da (oder aufgegeben), false: laden noch */
function bilder(st, dann) {
  const n = F.format(st).id + "-" + st.jahr, da = geholt.get(n); warte = n; if (da) return da.fertig;
  const e = { fertig: false }; geholt.set(n, e); const hol = async a => { const i = new Image(); i.src = `bilder/fluss/${n}-${a}?${F.STAND}`; await i.decode(); return createImageBitmap(i, { premultiplyAlpha: "none", colorSpaceConversion: "none" }); }, zu = ok => { if (e.fertig) return; e.fertig = true; e.ok = ok; if (!ok) setTimeout(() => geholt.delete(n), 60000); if (warte === n) dann(); };
  Promise.all(["farbe.webp", "lage.png", "spiegel.webp"].map(hol)).then(B => { [e.farbe, e.lage, e.spiegel] = B; zu(true); }, () => zu(false)); setTimeout(() => zu(false), 15000); return false;
}
function grafik() {
  if (gl || kaputt) return !!gl; el = document.createElement("canvas"); el.className = "sz-fu"; gl = el.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power", preserveDrawingBuffer: true }); if (!gl) { kaputt = true; el = null; return false; }
  const teil = (a, t) => { const s = gl.createShader(a); gl.shaderSource(s, t); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error("Fluss:", gl.getShaderInfoLog(s)); return s; };
  pr = gl.createProgram(); gl.attachShader(pr, teil(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, teil(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.error("Fluss:", gl.getProgramInfoLog(pr)); gl = null; kaputt = true; el = null; return false; }
  gl.useProgram(pr); U = new Map(); tex = {}; el.addEventListener("webglcontextlost", e => { e.preventDefault(); el.remove(); el = gl = pr = null; tex = {}; if (werte) setTimeout(() => werte && Szene.zeichne(), 400); }, { once: true }); return true;
}
const setze = (n, v) => { if (!U.has(n)) U.set(n, gl.getUniformLocation(pr, n)); const o = U.get(n); if (o === null) return; Array.isArray(v) ? v.length > 4 ? gl.uniform4fv(o, v) : v.length === 2 ? gl.uniform2f(o, ...v) : gl.uniform3f(o, ...v) : gl.uniform1f(o, v); };
function textur(n, i, b) {
  if (tex[n]?.b !== b) { if (tex[n]) gl.deleteTexture(tex[n].t); const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, b); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); tex[n] = { t, b }; }
  gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[n].t); gl.uniform1i(gl.getUniformLocation(pr, n), i);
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
  const b = geholt.get(F.format(st).id + "-" + st.jahr); if (!b?.ok || !grafik()) { werte = null; el?.remove(); return; }
  const hi = document.getElementById("szHimmel"); if (!el.isConnected) hi.insertBefore(el, hi.querySelector(".sz-la")); el.style.width = st.breit + "px"; el.style.height = st.hoch + "px";
  const P = st.fluss, K = P.K, h = st.h, { himmelL, sonneL } = lichter(st), c = v => v.map(x => klemm(x / 255)), W = { fruehling: [104, 134, 112], sommer: [92, 126, 98], herbst: [118, 120, 82], winter: [98, 128, 134] }[st.jahr];
  gl.useProgram(pr); textur("farbe", 0, b.farbe); textur("lage", 1, b.lage); textur("spiegel", 2, b.spiegel);
  const S = K.steine.flatMap(([u, Y, g, s]) => [(u - .5) * K.W / K.f * Y, Y, g * .5, s]); while (S.length < 64) S.push(0, 0, 0, 0);
  werte = { Bild: [K.W, K.H], Los: [P.x0, P.y0], mass: P.k, f: K.f, yh: K.yh, wl: K.wl, auge: K.auge, tief: h.tief, nacht: h.nacht, winter: +(st.jahr === "winter"), sonneAn: st.zeit && st.g.sonne ? klemm((h.H + 1) / 4) : 0, held: st.held ? st.held + P.aus[0] : 0, ende: st.held ? st.hoch - 6 : 1, trueb: { fruehling: 1.1, sommer: .95, herbst: 1.05, winter: .85 }[st.jahr],
    himmelL, sonneL, oben: c(h.farben[0]), mitte: c(h.farben[1]), hor: c(h.farben[2]), schein: c(h.schein), wasser: c(W), grund: c(st.grund), steine: S, sonneXY: [(st.g.x - P.x0) / P.k, 0] };
  groesse(st); male(performance.now()); st.flussBild = el;
}
let bb = 0, bh = 0;
function groesse(st) { if (st) { bb = st.breit; bh = st.hoch; } const q = Math.min(2, devicePixelRatio || 1) * fein, b = Math.round(bb * q), h = Math.round(bh * q); if (el.width !== b || el.height !== h) { el.width = b; el.height = h; } werte.q = b / bb; werte.R = [b, h]; gl.viewport(0, 0, b, h); for (const n in werte) setze(n, werte[n]); }
function male(t) { if (!gl || !werte) return; setze("T", Szene.bewegt() ? (t / 1000) % 3600 + 20 : 33.5); gl.disable(gl.BLEND); gl.drawArrays(gl.TRIANGLES, 0, 3); }
/* Je Bild. Auf langsamen Geräten wird das Wasser erst gröber, dann ruhiger */
function bild(t, B) {
  if (!B || !werte) return; const d = t - letzt; if (letzt && d < (lahm > 1 ? 95 : 30)) return; letzt = t;
  if (d < 400) { dt0 = dt0 * .92 + d * .08; if (dt0 > 62 && lahm < 3) { lahm++; dt0 = 34; fein = [1, .72, .5, .5][lahm]; groesse(); } } male(t);
}
function weg() { el?.remove(); werte = null; letzt = 0; warte = null; }
return { bilder, fertig, bild, weg, male };
})();

/* See und Wiese der Startseite: räumlich gerechnete Landschaften (tools/tal, bilder/tal). Je Ort, Format und Jahreszeit ein Farbbild (oben Licht vom Himmel, darunter Licht der Sonne)
   und eine Lage (Deckung, Entfernung). Die Grafikkarte mischt daraus einmal das Licht der Uhrzeit samt Dunst, das Ergebnis liegt als stehendes Bild auf der Leinwand der Landschaft (.sz-la).
   Bewegt wird nur das Wasser des Sees: ein schmaler Streifen (.sz-ws) hinter dem Land, der das fertige Bild samt Himmel spiegelt.
   Maße: SzGrund.tal und lage() in szene-grund.js. Fehlen Bilder oder WebGL, zeichnet szene.js die Landschaft wie früher selbst */
window.SzTal = (() => {
"use strict";
const { klemm, mix, leinwand } = Szene, T = SzGrund.tal;
/* oben: erste Zeile des Bilds, haus: Fuß des Schulhauses und Bildpunkte je Meter (schreibt tools/tal/packen.py) */
const MASSE = /*MASSE*/{"see-breit":{"oben":554,"haus":[993.6,784.58,3.0968]},"see-flach":{"oben":267,"haus":[441.0,466.32,3.0968]},"see-hoch":{"oben":266,"haus":[270.9,466.99,3.0968]},"see-tablet":{"oben":560,"haus":[431.25,784.54,3.0968]},"wiese-breit":{"oben":518,"haus":[993.6,752.04,3.3411]},"wiese-flach":{"oben":278,"haus":[441.0,469.78,3.3411]},"wiese-hoch":{"oben":286,"haus":[270.9,470.45,3.3411]},"wiese-tablet":{"oben":545,"haus":[431.25,752.17,3.3411]}}/**/;
const VS = `#version 300 es
void main(){ gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.); }`;
const KOPF = `#version 300 es
precision highp float; precision highp int; out vec4 aus; uniform vec2 R; uniform float q,k,wl,T; uniform vec3 himmelL,sonneL,mitte,hor,schein;
vec3 lin(vec3 c){ return c*c*(c*.305306+.682171)+c*.012522878; }
vec3 srgb(vec3 c){ return mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c)); }
float hs(vec2 p){ uvec2 u=uvec2(ivec2(p)+ivec2(32768)); u=u*uvec2(1597334673u,3812015801u); uint n=(u.x^u.y)*1597334673u; return float(n>>8)*(1./16777216.); }`;
/* Land: Licht mischen, Dunst nach Entfernung, Schein der tiefen Sonne in der Ferne. nah > 0: nur, was näher liegt (Maske für Vögel dahinter) */
const FL = KOPF + `
uniform sampler2D farbe,lage; uniform vec2 Bild; uniform float weite,tief,sonneX,nah,rand,dicht;
void main(){ vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/q/k, u=p/Bild; if(u.x>1.||u.y>1.){ u=min(u,1.); }
  float ty=float(textureSize(farbe,0).y), v=clamp(u.y,.0,1.-2./ty); vec2 dx=vec2(dFdx(u.x),0.), dy=vec2(0.,dFdy(u.y)*.5);
  float a=texture(lage,vec2(u.x,u.y*2./3.)).r, D=exp(textureGrad(lage,vec2(u.x*.5,(2.+clamp(u.y,.004,.996))/3.),vec2(0.),vec2(0.)).r*9.9035);
  vec3 c=lin(textureGrad(farbe,vec2(u.x,v*.5),dx,dy).rgb)*himmelL+lin(textureGrad(farbe,vec2(u.x,.5+v*.5),dx,dy).rgb)*1.6667*sonneL;
  float d=(1.-exp(-max(D-60.,0.)/weite))*dicht; vec3 luft=mix(lin(hor),lin(mitte),.45);
  c=mix(c,luft,d); float x=(p.x*k-sonneX)/(Bild.x*k*.30); c+=lin(schein)*exp(-x*x)*tief*(.10*smoothstep(100.,900.,D)+.32*d);
  if(nah>0.) a*=1.-smoothstep(nah*.94,nah*1.06,p.x<rand*Bild.x?D*nah/104.:D);
  c=srgb(c)+(hs(gl_FragCoord.xy)-.5)/255.; aus=vec4(clamp(c,0.,1.)*a,a); }`;
/* Wasser: Spiegelbild mit flachen Wellen, dazwischen ziehen Böen */
const FW = KOPF + `
uniform sampler2D spiegel,wellen; uniform vec2 S; uniform float glanz,glanzX; uniform vec3 grund;
void main(){ vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/q; float y=p.y+.5, Yo=7.*1440.*k/(y+22.*k); vec2 o=vec2((p.x-S.x*.5)/(1440.*k)*Yo,Yo); float nahe=smoothstep(380.,80.,Yo);
  vec4 w1=texture(wellen,vec2(o.x*.030-T*.006,o.y*.021+T*.010)), w2=texture(wellen,vec2(o.x*.083+T*.009,o.y*.052+T*.017)+.37), w3=texture(wellen,vec2(o.x*.0032-T*.0011,o.y*.0062+T*.0006)+.11);
  float boe=smoothstep(.47,.66,w3.a+(w1.a-.5)*.22); vec2 n=(w1.rg-.5)*.9+(w2.rg-.5)*.75; n*=.45+.75*boe;
  float zug=(3.+26.*nahe)*k; vec2 z=vec2(p.x+n.x*zug*.45,S.y-y*1.12-abs(n.y)*zug*.9-n.y*zug*.6); vec3 r=vec3(0.); float g=0., b=(1.2+7.*nahe+13.*boe*(.35+nahe))*k;
  for(int i=-2;i<=2;i++){ float e=float(i), m=exp(-e*e*.35); r+=lin(texture(spiegel,vec2(z.x+e*.35*k,min(z.y-(e+1.)*b*.55,S.y-1.5))/S).rgb)*m; g+=m; } r/=g;
  r=mix(r,mix(lin(mitte),lin(hor),.45)*.92,boe*(.16+.20*nahe));
  float cs=(y+22.*k)/(1440.*k)+abs(n.y)*.10, F=.04+.96*pow(1.-clamp(cs,0.,1.),5.); vec3 tiefe=lin(grund)*(himmelL*.8+sonneL*.35);
  vec3 c=mix(tiefe,r,clamp(F*(.97-.10*nahe),0.,1.)); c*=1.+(n.y*.55)*(.25+.75*nahe);
  /* Glitzern unter Sonne oder Mond, funkelt auf den Wellenkämmen */
  float dx=(p.x-glanzX)/((26.+95.*nahe)*k), fu=(w1.r-.5)*.9+(w2.g-.5)*1.1+(texture(wellen,vec2(o.x*.19-T*.03,o.y*.11+T*.045)).r-.5)*1.1; c+=lin(schein)*glanz*exp(-dx*dx)*(smoothstep(.16,.34,fu)+.10);
  c=mix(c,lin(hor),exp(-y*y/(2.2*k*k))*.35); c=srgb(max(c,0.))+(hs(gl_FragCoord.xy)-.5)/255.; aus=vec4(clamp(c,0.,1.),1.); }`;
/* Kachel 512, nahtlos: rg Neigung der Wellen, a Rauschen */
const FK = `#version 300 es
precision highp float; precision highp int; out vec4 aus;
float hs(vec2 p,float n){ p=mod(p,n); uvec2 u=uvec2(p)+uvec2(uint(n)*17u,91u); u=u*uvec2(1597334673u,3812015801u); uint k=(u.x^u.y)*1597334673u; k^=k>>15; return float((k*2246822519u)>>8)*(1./16777216.); }
float r2(vec2 u,float n){ vec2 p=u*n,i=floor(p),g=p-i; g=g*g*g*(g*(g*6.-15.)+10.); return mix(mix(hs(i,n),hs(i+vec2(1,0),n),g.x),mix(hs(i+vec2(0,1),n),hs(i+vec2(1,1),n),g.x),g.y); }
float fw(vec2 u,float n){ return .5*r2(u,n)+.26*r2(u+.13,n*2.)+.15*r2(u+.37,n*4.)+.09*r2(u+.71,n*8.); }
float ho(vec2 u){ vec2 w=vec2(fw(u+.2,3.),fw(u+.6,3.))-.5; return fw(u+w*.22,5.); }
void main(){ vec2 u=gl_FragCoord.xy/512.; float e=1.5/512.,h=ho(u); vec2 n=vec2(h-ho(u+vec2(e,0.)),h-ho(u+vec2(0.,e)))/e*.16; aus=vec4(clamp(n+.5,0.,1.),0.,fw(u,4.)); }`;
let el = null, gl = null, PL, PW, kaputt = false, kachel = null, tex = {}, werte = null, letzt = 0, lahm = 0, dt0 = 0, warte = null, mal = null;
const geholt = new Map(), name = st => `${st.ort}-${st.tal.id}-${st.jahr}`;
/* Bilder dieser Jahreszeit und dieses Formats. true: da (oder aufgegeben), false: laden noch */
function bilder(st, dann) {
  const n = name(st), da = geholt.get(n); warte = n; if (kaputt) return true; if (da) return da.fertig;
  const e = { fertig: false, ok: false }; geholt.set(n, e); const zu = ok => { if (e.ok || e.fertig && !ok) return; e.fertig = true; e.ok = ok; if (!ok) setTimeout(() => { if (geholt.get(n) === e && !e.ok) geholt.delete(n); }, 60000); if (warte === n) dann(); };
  const hol = async a => { for (let i = 0; ; i++) try { const b = new Image(); b.src = `${BILDORT}bilder/tal/${n}-${a}.webp?${T.STAND}`; await b.decode(); return await createImageBitmap(b, { premultiplyAlpha: "none", colorSpaceConversion: "none" }); } catch (f) { if (i > 2) throw f; await new Promise(r => setTimeout(r, 1500 * 2 ** i)); } };
  Promise.all(["farbe", "lage"].map(hol)).then(([f, l]) => { e.farbe = f; e.lage = l; zu(true); }, () => zu(false)); setTimeout(() => zu(false), 15000); return false;
}
function programm(fs) {
  const p = gl.createProgram(); for (const [a, t] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(a); gl.shaderSource(s, t); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error("Tal:", gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
  gl.linkProgram(p); return gl.getProgramParameter(p, gl.LINK_STATUS) ? { p, U: new Map() } : null;
}
function setze(P, W) { gl.useProgram(P.p); for (const n in W) { if (!P.U.has(n)) P.U.set(n, gl.getUniformLocation(P.p, n)); const o = P.U.get(n), v = W[n]; if (o === null) continue; Array.isArray(v) ? v.length === 2 ? gl.uniform2f(o, ...v) : gl.uniform3f(o, ...v) : gl.uniform1f(o, v); } }
function lege(P, n, i, t) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.useProgram(P.p); gl.uniform1i(gl.getUniformLocation(P.p, n), i); }
function textur(n, i, b, grau, wieder) {
  if (tex[n]?.b === b && !wieder) return tex[n].t; if (tex[n]) gl.deleteTexture(tex[n].t); const t = gl.createTexture(), stufen = n === "farbe"; gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  grau ? gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, b) : gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, b); if (stufen) gl.generateMipmap(gl.TEXTURE_2D);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, stufen ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); tex[n] = { t, b }; return t;
}
function grafik() {
  if (gl || kaputt) return !!gl; el = document.createElement("canvas"); el.className = "sz-ws"; gl = el.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power", preserveDrawingBuffer: true });
  PL = gl && programm(FL); PW = PL && programm(FW); const PK = PW && programm(FK); if (!PK) { gl = null; el = null; kaputt = true; return false; }
  tex = {}; const r = gl.createFramebuffer(); kachel = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, kachel); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 512, 512, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.bindFramebuffer(gl.FRAMEBUFFER, r); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, kachel, 0); gl.viewport(0, 0, 512, 512); gl.useProgram(PK.p); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(r); gl.deleteProgram(PK.p);
  gl.bindTexture(gl.TEXTURE_2D, kachel); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  el.addEventListener("webglcontextlost", e => { e.preventDefault(); const an = werte; weg(); el = gl = null; tex = {}; if (an) setTimeout(() => Szene.zeichne(), 400); }, { once: true }); return true;
}
const da = st => !!(st.tal && MASSE[`${st.ort}-${st.tal.id}`] && geholt.get(name(st))?.ok && grafik());
/* licht() aus szene-grund.js nennt die Farbe des Lands, hier wird sie auf Himmel und Sonne verteilt. Nachts scheint statt der Sonne der Mond */
function lichter(st, L0) {
  const h = st.h, wi = st.jahr === "winter", T0 = wi ? mix([1.0, 1.07, .90], [1, 1, 1], h.nacht) : [1, 1, 1], L = L0.map((v, i) => v ** 1.75 * T0[i]),   // Schnee am Tag ohne Lilastich
    so = st.zeit ? klemm((h.H + 1.5) / 9) * (h.nacht ? 0 : 1) : 1, d = st.dunkel ? .55 : 1, mond = st.g.sonne || !st.zeit ? 0 : h.nacht * st.mondhell * .07, warm = mix([1, 1, 1], [1.25, .78, .42], h.tief);
  return { himmelL: L.map(v => v * (1.05 - .20 * so) * (1 + .4 * h.nacht) * (wi ? .92 : 1)), sonneL: L.map((v, i) => v * so * warm[i] * d * (wi ? .88 : 1) * (1 + .5 * h.tief) + mond * [.6, .78, 1.25][i]) };
}
/* Land in den Farben dieser Uhrzeit auf c malen. Zurück kommt der Streifen nur mit dem, was vorn steht ({ c, y, h }) */
function land(c, st, dpr, L, hor) {
  const b = geholt.get(name(st)), K = st.tal, M = MASSE[`${st.ort}-${K.id}`], k = st.s, h = st.h, y0 = st.wl - ((K[st.ort] || K.wl) - M.oben) * k, hh = st.hoch - y0, f = v => v.map(x => klemm(x / 255));
  el.width = Math.round(st.breit * dpr); el.height = Math.round(hh * dpr); gl.viewport(0, 0, el.width, el.height); gl.disable(gl.BLEND);
  const tf = textur("farbe", 0, b.farbe), tl = textur("lage", 1, b.lage, true); lege(PL, "farbe", 0, tf); lege(PL, "lage", 1, tl);
  const W = { R: [el.width, el.height], q: dpr, k, Bild: [K.W, K.H - M.oben], weite: { fruehling: 9500, sommer: 9500, herbst: 7600, winter: 10500 }[st.jahr], dicht: .72, tief: st.zeit && st.g.sonne ? h.tief * (st.dunkel ? .3 : 1) : 0, sonneX: st.g.x, rand: st.ort === "wiese" ? .2 : 0, ...lichter(st, L), mitte: f(h.farben[1]), hor: f(hor), schein: f(h.schein), T: 0, nah: 0, wl: st.wl };
  setze(PL, W); gl.drawArrays(gl.TRIANGLES, 0, 3); c.drawImage(el, 0, y0, st.breit, hh); fenster(c, st, M);
  const n = leinwand(el.width, el.height); setze(PL, { nah: st.ort === "wiese" ? 56 : 104 }); gl.drawArrays(gl.TRIANGLES, 0, 3); n.getContext("2d").drawImage(el, 0, 0); return { c: n, y: y0, h: hh };
}
/* Abends brennt Licht im Schulhaus */
const FENSTER = [-4.6, -2.8, 2.8, 4.6].flatMap(x => [[x - .42, 1.2, .84, 1.3], [x - .42, 3.7, .84, 1.3]]).concat([[-.4, 4.2, .8, 1.2]]);
function fenster(c, st, M) {
  const an = !st.zeit ? 0 : klemm((2 - st.h.H) / 4); if (an < .03 || !M.haus) return; const [u, v, m] = M.haus, K = st.tal, k = st.s, x = u * k, y = st.wl + (v - (K[st.ort] || K.wl)) * k, s = m * k;
  c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha = an; c.fillStyle = "#ffd894"; const cs = Math.cos(.22), sn = Math.sin(.22); FENSTER.forEach(([a, b, w, h], i) => i !== 3 && i !== 4 && c.fillRect(a * cs - 4 * sn, -b - h, w * cs, h)); c.globalCompositeOperation = "lighter"; const G = c.createRadialGradient(0, -3, 0, 0, -3, 15); G.addColorStop(0, "rgba(255,180,90,.30)"); G.addColorStop(1, "rgba(255,180,90,0)"); c.fillStyle = G; c.fillRect(-15, -18, 30, 30); c.restore();
}
/* Wasser einhängen: bild ist alles über dem Wasser (Himmel, Berge, Bäume), Maß in CSS-Punkten mal 1 */
function wasser(st, bild, L, hor) {
  const h = st.h, f = v => v.map(x => klemm(x / 255)), hi = document.getElementById("szHimmel"); if (!el.isConnected) hi.insertBefore(el, hi.querySelector(".sz-la"));
  el.style.cssText = `top:${st.wl}px;height:${st.hoch - st.wl}px;width:${st.breit}px;bottom:auto`; textur("spiegel", 2, bild, false, true); lege(PW, "spiegel", 2, tex.spiegel.t); lege(PW, "wellen", 3, kachel);
  werte = { k: st.s, wl: st.wl, S: [st.breit, st.wl], ...lichter(st, L), mitte: f(h.farben[1]), hor: f(hor), schein: f(h.schein), glanz: !st.zeit || st.dunkel ? 0 : st.g.sonne ? (.12 + .75 * h.tief) * klemm((h.H + 1) / 3) : h.nacht * st.mondhell * .30, glanzX: st.g.x, grund: f({ fruehling: [44, 98, 104], sommer: [30, 92, 104], herbst: [44, 80, 84], winter: [40, 78, 98] }[st.jahr]) }; mal = [st.breit, st.hoch - st.wl]; groesse(); male(performance.now());
}
/* Weiches Wasser braucht höchstens 1,5 Punkte je CSS-Punkt */
function groesse() { const [b, h] = mal, q = Math.min(1.5, devicePixelRatio || 1, Math.sqrt(9e5 / (b * h))) * [1, .8, .66, .6, 1][lahm]; el.width = Math.round(b * q); el.height = Math.round(h * q); gl.viewport(0, 0, el.width, el.height); setze(PW, { ...werte, q: el.width / b, R: [el.width, el.height] }); }
function male(t) { if (!gl || !werte) return; setze(PW, { T: Szene.bewegt() ? (t / 1000) % 3600 + 20 : 33.5 }); gl.drawArrays(gl.TRIANGLES, 0, 3); }
/* Je Bild, höchstens 30 in der Sekunde. Auf langsamen Geräten wird das Wasser erst gröber, dann ruhiger, zuletzt steht es still */
function bild(t, B) {
  if (!B || !werte || lahm > 3) return; const d = t - letzt; if (letzt && d < (lahm > 1 ? 95 : 30)) return; letzt = t;
  if (d < 2500) { dt0 = dt0 * .92 + Math.min(d, 260) * .08; if (dt0 > (lahm > 1 ? 150 : 62)) { lahm++; dt0 = lahm > 1 ? 95 : 34; groesse(); } } male(t);
}
function weg() { el?.remove(); werte = null; letzt = 0; }
return { bilder, da, land, wasser, bild, weg, geladen: () => geholt };
})();

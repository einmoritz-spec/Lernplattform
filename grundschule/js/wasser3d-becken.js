/* Zeichnet die Tiere aus js/wasser3d.js in einen laufenden WebGL-2-Kontext, der weder Tiefe noch Kantenglättung haben muss.
     const B = Wasser3D.becken(gl);
     await B.lade([["bachforelle", 200], …]);                     Länge in Gerätepunkten, einmal vor dem ersten Auftritt
     const t = B.neu("bachforelle", 200, { saat, raum, boden, platz, strom, seite });   boden(x, z): Höhe des Grunds, nur damit werfen Schwimmer Schatten;   t.leben: js/wasser3d-leben.js, je Bild t.leben.schritt(dt)
     t.stelle([x, y, z], blick, zeit)                             oder selbst führen: Ort in Metern, Blick in Radiant (0 rechts, PI / 2 ins Bild hinein, PI links), Zeit in Sekunden
     B.male([t, …], sicht)                                        zeichnet und stellt alle benutzten GL-Zustände wieder her
     t.weg(); B.weg()
   strom: [x, z] in m/s, ohne Angabe [0, .28], also auf uns zu. Stehende Fische schauen dann schräg ins Bild (stelle: Blick etwa .6 oder PI - .6)
   Raum in Metern: x nach rechts, y nach oben, z zu uns. sicht:
     null: [px, py]  Ort des Nullpunkts auf der Leinwand in Gerätepunkten von links oben,  mass: Gerätepunkte je Meter
     himmel, sonne   Licht der Tageszeit, linear, wie himmelL und sonneL in szene-fluss.js
     kipp            Blick von oben in Radiant (.16),  linie: Wasserlinie in Gerätepunkten von oben, darüber wird nichts gezeichnet
     wasser, dunst   Farbe (linear, schon beleuchtet) und Anteil 0 bis 1, mit dem sie die Tiere überzieht
     deck            Deckkraft 0 bis 1,  aus: [von, bis] läuft nach unten hin aus, in Gerätepunkten von oben
     lage, ort, D    Bild mit unter Wasser (g) und Entfernung (b, 130 hoch b), sein Ort [x, y, 1 / Breite, 1 / Höhe] in Gerätepunkten, Entfernung des Tiers: Näheres und Land decken es ab
     wellen, zeit, netz   Kachel mit dem Lichtnetz im Blaukanal, Sekunden, Stärke (0 aus) */
Wasser3D.becken = gl => {
"use strict";
const W = Wasser3D, { min, max, ceil, floor, sin, cos, hypot, PI } = Math, E = W.programm(gl);
/* Fertiges Bild auf die Leinwand legen (uArt 0) oder weicher Schatten am Grund (uArt 1) */
const VQ = `#version 300 es
uniform vec4 uOrt;uniform vec2 uGr;out vec2 vU,vP;void main(){vec2 e=vec2(gl_VertexID&1,gl_VertexID>>1);vU=e;vP=uOrt.xy+e*uOrt.zw;gl_Position=vec4(vP/uGr*2.-1.,0.,1.);}`, FQ = `#version 300 es
precision highp float;in vec2 vU,vP;out vec4 o;uniform sampler2D uBild,uWellen;uniform vec2 uTeil,uGr,uNull;uniform int uArt;uniform vec4 uWasser;uniform vec3 uNetz;uniform float uLinie,uMass,uStark,uDeck,uD;uniform sampler2D uLage;uniform vec4 uOrtL;uniform vec2 uAus;
void main(){float yo=uGr.y-vP.y,unter=smoothstep(-1.,2.,yo-uLinie)*uDeck;if(uAus.y>0.)unter*=1.-smoothstep(uAus.x,uAus.y,yo);if(uD>0.){vec3 l=texture(uLage,clamp((vec2(vP.x,yo)-uOrtL.xy)*uOrtL.zw,vec2(.002),vec2(.998))).rgb;unter*=smoothstep(.35,.9,l.g)*smoothstep(-.06,.06,pow(130.,l.b)-uD);}if(uArt==1){vec2 d=vU*2.-1.;float r=dot(d,d);float a=uStark*pow(max(0.,1.-r),1.5)*unter;o=vec4(0.,0.,0.,a);return;}
vec2 w=vec2(sin(vP.y/uMass*42.+uNetz.y*1.1),cos(vP.x/uMass*34.+uNetz.y*.9))*uMass*.0011;vec2 e=1./vec2(textureSize(uBild,0));vec4 c=texture(uBild,clamp(vU*uTeil+w*e,e,uTeil-e));
if(uNetz.x>0.){vec2 p=(vP-uNull)/uMass*vec2(1.,.5);float t=uNetz.y,n=min(texture(uWellen,p*.9+vec2(-t*.045,t*.018)).b,texture(uWellen,p*.77+vec2(-t*.02,-t*.027)+.41).b)*2.1;c.rgb*=1.+uNetz.x*(n-.30);c.rgb=min(c.rgb,vec3(c.a));}
vec3 k=mix(uWasser.rgb*12.92,1.055*pow(max(uWasser.rgb,1e-5),vec3(1./2.4))-.055,step(.0031308,uWasser.rgb));o=vec4(mix(c.rgb,k*c.a,uWasser.a),c.a)*unter;}`;
let Q = null; const quad = () => Q ||= E.bau(VQ, FQ), leer = gl.createVertexArray(), proben = min(4, gl.getParameter(gl.MAX_SAMPLES));
/* Zwischenbild mit Tiefe und Kantenglättung, wächst nur bei Bedarf */
let Z = null; const frei = () => { if (Z) { gl.deleteFramebuffer(Z.fM); gl.deleteFramebuffer(Z.fT); gl.deleteRenderbuffer(Z.rF); gl.deleteRenderbuffer(Z.rT); gl.deleteTexture(Z.t); Z = null; } };
function zwischen(b, h) {
  if (Z && Z.b >= b && Z.h >= h) return Z; b = ceil(max(b, Z?.b || 0) / 128) * 128; h = ceil(max(h, Z?.h || 0) / 128) * 128; frei();
  const puffer = f => { const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, proben, f, b, h); return r; }, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, b, h); for (const [k, w] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, w);
  Z = { b, h, t, rF: puffer(gl.RGBA8), rT: puffer(gl.DEPTH_COMPONENT16), fM: gl.createFramebuffer(), fT: gl.createFramebuffer() };
  gl.bindFramebuffer(gl.FRAMEBUFFER, Z.fM); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, Z.rF); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, Z.rT); gl.bindFramebuffer(gl.FRAMEBUFFER, Z.fT); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.bindRenderbuffer(gl.RENDERBUFFER, null); return Z;
}
/* GL-Zustände merken und zurückgeben. Der Browser kennt sie selbst, die Grafikkarte wird dafür nicht angehalten */
function merke() {
  const g = n => gl.getParameter(gl[n]), an = ["BLEND", "DEPTH_TEST", "CULL_FACE", "SCISSOR_TEST"].map(n => [gl[n], gl.isEnabled(gl[n])]), p = g("CURRENT_PROGRAM"), va = g("VERTEX_ARRAY_BINDING"), fz = g("DRAW_FRAMEBUFFER_BINDING"), fl = g("READ_FRAMEBUFFER_BINDING"), vp = g("VIEWPORT"), ak = g("ACTIVE_TEXTURE"), tm = g("DEPTH_WRITEMASK"), tf = g("DEPTH_FUNC"), cl = g("COLOR_CLEAR_VALUE"), bl = ["BLEND_SRC_RGB", "BLEND_DST_RGB", "BLEND_SRC_ALPHA", "BLEND_DST_ALPHA"].map(g), tx = [0, 1, 2].map(i => { gl.activeTexture(gl.TEXTURE0 + i); return g("TEXTURE_BINDING_2D"); });
  return () => { gl.useProgram(p); gl.bindVertexArray(va); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, fz); gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fl); gl.viewport(...vp); tx.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); }); gl.activeTexture(ak); gl.depthMask(tm); gl.depthFunc(tf); gl.clearColor(...cl); gl.blendFuncSeparate(...bl); for (const [n, w] of an) w ? gl.enable(n) : gl.disable(n); };
}
const lade = (L, pfad) => { quad(); return W.lade(gl, L, pfad); };
function neu(id, px, o = {}) {
  let grund = 0, alt = null; const gefuehrt = { boden: () => grund }, leben = W.leben(id, { boden: gefuehrt.boden, strom: [0, .28], ...o }), bild = W.neu(gl, id, o.saat, px); let fuehrer = null;
  return { id, leben, bild, laenge: leben.laenge, boden: o.boden || (id !== "groppe" && !W.ARTEN[id].beine ? () => -99 /* Grund unbekannt, kein Schatten */ : gefuehrt.boden), schwimmt: id !== "groppe" && !W.ARTEN[id].beine,
    stelle(ort, blick, zeit) { grund = ort[1]; const f = fuehrer ||= W.leben(id, { saat: o.saat, laenge: leben.laenge, fest: true, boden: this.schwimmt ? () => -99 : () => grund, platz: [ort[0], this.schwimmt ? 0 : ort[1], ort[2]], hoch: ort[1] + 99, gier: blick, strom: [0, .28] }), S = f.S, dt = alt === null ? .016 : max(0, min(.1, zeit - alt)); alt = zeit; this.leben = f; if (this.schwimmt) { S.eil = dt > .002 ? min(1.5, hypot(ort[0] - (this.ort || ort)[0], ort[2] - (this.ort || ort)[2]) / dt) : S.eil; this.ort = [...ort]; S.blick = blick; } S.gier = blick; S.p[0] = ort[0]; S.p[2] = ort[2]; if (this.schwimmt) { S.p[1] = ort[1]; S.tat = "stehen"; S.hof = [ort[0], ort[1] + 99, ort[2]]; } for (let r = dt; r > 1e-5; r -= .02) f.schritt(min(r, .02)); S.gier = blick; S.p[0] = ort[0]; S.p[2] = ort[2]; if (this.schwimmt) S.p[1] = ort[1]; },
    weg() { bild.weg(); } };
}
function male(T, s) {
  if (!T.length || gl.isContextLost()) return; const B = gl.drawingBufferWidth, H = gl.drawingBufferHeight, k = s.kipp ?? .16, ck = cos(k), sk = sin(k), m = s.mass, F = [];
  /* Rechtecke auf der Leinwand (y von unten), was sich überlappt, kommt in ein gemeinsames Zwischenbild */
  for (const t of T) { const M = t.leben.lage(), i = t.id === "edelkrebs" ? .3 : t.id === "koecherfliege" ? .42 : .5, O = [0, 1, 2].map(j => M[12 + j] - i * M[j]) /* Mitte des Tiers, M selbst sitzt am Maul */, x = s.null[0] + O[0] * m, y = H - s.null[1] + (O[1] * ck - O[2] * sk) * m, r = t.laenge * m * (t.id === "edelkrebs" ? 1 : .68) + 3, f = t.laenge * m * (t.id === "edelkrebs" ? .60 : .46), q = [max(0, floor(x - r)), max(0, floor(y - f)), min(B, ceil(x + r)), min(H, ceil(y + f))]; if (q[2] > q[0] && q[3] > q[1]) F.push({ q, T: [{ t, M, O }] }); }
  if (!F.length) return; const fl = q => (q[2] - q[0]) * (q[3] - q[1]);
  for (let i = 0; i < F.length; i++) for (let j = i + 1; j < F.length; j++) { const a = F[i].q, b = F[j].q, u = [min(a[0], b[0]), min(a[1], b[1]), max(a[2], b[2]), max(a[3], b[3])]; if (fl(u) < (fl(a) + fl(b)) * 1.35) { F[i].q = u; F[i].T.push(...F[j].T); F.splice(j, 1); i = -1; break; } }
  const zurueck = merke(), hi = s.himmel || [1, 1, 1], so = s.sonne || [1, 1, 1], licht = { sonne: W.v.e([.28, 1, .42]), sf: [.92 * so[0], .94 * so[1], .86 * so[2]], himmel: [.27 * hi[0], .34 * hi[1], .31 * hi[2]], grund: [.13 * hi[0], .14 * hi[1], .10 * hi[2]] }, wasser = { dunst: [0, 0, 0, 0], netz: 0, welle: 1, ab: 0 }, P = quad(), ziel = gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING);
  const legen = (art, q) => { gl.useProgram(P.p); gl.bindVertexArray(leer); gl.uniform1i(P.u("uArt"), art); gl.uniform4f(P.u("uOrt"), q[0], q[1], q[2] - q[0], q[3] - q[1]); };
  gl.disable(gl.SCISSOR_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.viewport(0, 0, B, H);
  gl.useProgram(P.p); gl.uniform2f(P.u("uGr"), B, H); gl.uniform2f(P.u("uNull"), s.null[0], H - s.null[1]); gl.uniform1f(P.u("uLinie"), s.linie ?? -9); gl.uniform1f(P.u("uMass"), m); gl.uniform1i(P.u("uBild"), 0); gl.uniform1i(P.u("uWellen"), 1); gl.uniform4f(P.u("uWasser"), ...(s.wasser || [0, 0, 0]), s.dunst ?? .26); gl.uniform1i(P.u("uLage"), 2); gl.uniform1f(P.u("uD"), s.lage ? s.D || 0 : 0); gl.uniform4f(P.u("uOrtL"), ...(s.ort || [0, 0, 1, 1])); gl.uniform1f(P.u("uDeck"), s.deck ?? 1); gl.uniform2f(P.u("uAus"), ...(s.aus || [0, 0])); if (s.lage) { gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, s.lage); gl.activeTexture(gl.TEXTURE0); } gl.uniform3f(P.u("uNetz"), s.wellen ? s.netz ?? .45 : 0, s.zeit || 0, 0);
  /* Schatten am Grund: je höher das Tier schwimmt, desto breiter und schwächer */
  const hell = min(1, (so[0] + so[1] + so[2]) / 3); for (const f of F) for (const { t, M, O } of f.T) { const g = t.boden(O[0], O[2]), d = max(0, O[1] - g); if (g < -50) continue; const st = (.24 + .30 * hell) * Math.exp(-d * 5.5); if (st < .03) continue; const l = hypot(M[0], M[2]) ? Math.abs(M[0]) / hypot(M[0], M[2]) : 1, r = t.laenge * m * (.20 + .28 * l + d * .5), x = s.null[0] + (O[0] - d * .28) * m, y = H - s.null[1] + (g * ck - O[2] * sk) * m, h = t.laenge * m * (.13 + d * .3); gl.uniform1f(P.u("uStark"), st); legen(1, [x - r, y - h, x + r, y + h]); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  for (const f of F) {
    const q = f.q, b = q[2] - q[0], h = q[3] - q[1]; gl.activeTexture(gl.TEXTURE0); const z = zwischen(b, h); gl.bindTexture(gl.TEXTURE_2D, null); gl.bindFramebuffer(gl.FRAMEBUFFER, z.fM); gl.viewport(0, 0, b, h); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, b, h); gl.depthMask(true); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.SCISSOR_TEST);
    /* Parallele Sicht, um k von oben gekippt */ const X = 2 * m / b, Y = 2 * m / h, x0 = (s.null[0] - q[0]) / b * 2 - 1, y0 = (H - s.null[1] - q[1]) / h * 2 - 1, V = new Float32Array([X, 0, 0, 0, 0, Y * ck, -sk / 4, 0, 0, -Y * sk, -ck / 4, 0, x0, y0, 0, 1]);
    f.T.sort((a, c) => a.M[14] - c.M[14]); for (const { t, M, O } of f.T) t.bild.zeichne({ M, V, haltung: { ...t.leben.haltung() }, auge: [O[0], O[1] + sk * 3, O[2] + ck * 3], licht, wasser });
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, z.fM); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, z.fT); gl.blitFramebuffer(0, 0, b, h, 0, 0, b, h, gl.COLOR_BUFFER_BIT, gl.NEAREST); gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]);
    gl.bindFramebuffer(gl.FRAMEBUFFER, ziel); gl.viewport(0, 0, B, H); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, s.wellen || null); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, z.t); legen(0, q); gl.uniform2f(P.u("uTeil"), b / z.b, h / z.h); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  zurueck();
}
return { lade, neu, male, weg() { frei(); gl.deleteVertexArray(leer); } };
};

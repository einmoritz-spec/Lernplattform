/* Zeichnet die leichten Lurche (modelle/lurche, tools/lurch3d/leicht.js) in einen laufenden WebGL-2-Kontext ohne Tiefe und Kantenglättung, unter Wasser und an Land. Gleiche Schnittstelle wie js/wasser3d-becken.js:
     const B = Lurch3D.becken(gl);
     await B.lade(["bergmolch", …]);                         vor dem ersten Auftritt; auch [["bergmolch", px], …] wie bei den Fischen
     const t = B.neu("bergmolch", { saat, platz: [x, y, z], raum: { x: [a, b], z: [a, b] }, blick, nass, boden });
        platz: Mitte des Reviers in Metern, y ist der Grund. raum: Grenzen um platz. boden(x, z): Höhe über platz. nass: unter Wasser (sonst an Land). blick: Radiant, 0 rechts, PI links
     t.schritt(dt)                                             je Bild, das Tier führt sich selbst: gehen, schwimmen, springen, ausruhen
     t.nach(x, z)                                              geht zu diesem Ort (Meter, wie platz), t.unterwegs sagt, ob noch. So kommen und gehen die Tiere
     t.tu("rufen")                                             siehe t.taten;   t.deckung 0 bis 1 zum Ein- und Ausblenden;   t.ort: Ort in Metern
     B.male([t, …], sicht)                                     sicht wie bei den Fischen (null, mass, himmel, sonne, kipp, linie, wasser, dunst, wellen, zeit, netz). linie, wasser, dunst, netz gelten nur unter Wasser
     t.weg(); B.weg()
   Raum in Metern: x nach rechts, y nach oben, z zu uns */
Lurch3D.becken = (gl, pfad) => {
"use strict"; pfad ||= "modelle/lurche/";
const L3 = Lurch3D, { v } = Saeuger3D, { min, max, ceil, floor, sin, cos, abs, exp } = Math;
const VQ = `#version 300 es
uniform vec4 uOrt;uniform vec2 uGr;out vec2 vU,vP;void main(){vec2 e=vec2(gl_VertexID&1,gl_VertexID>>1);vU=e;vP=uOrt.xy+e*uOrt.zw;gl_Position=vec4(vP/uGr*2.-1.,0.,1.);}`, FQ = `#version 300 es
precision highp float;in vec2 vU,vP;out vec4 o;uniform sampler2D uBild,uWellen;uniform vec2 uTeil,uGr,uNull,uNetz;uniform int uArt;uniform vec4 uWasser;uniform float uLinie,uMass,uStark;
void main(){float unter=uLinie<0.?1.:smoothstep(-1.,2.,uGr.y-vP.y-uLinie);if(uArt==1){vec2 d=vU*2.-1.;float r=dot(d,d);o=vec4(0.,0.,0.,uStark*pow(max(0.,1.-r),1.5)*unter);return;}
vec2 w=uLinie<0.?vec2(0.):vec2(sin(vP.y/uMass*42.+uNetz.y*1.1),cos(vP.x/uMass*34.+uNetz.y*.9))*uMass*.0008;vec2 e=1./vec2(textureSize(uBild,0));vec4 c=texture(uBild,clamp(vU*uTeil+w*e,e,uTeil-e));
if(uNetz.x>0.){vec2 p=(vP-uNull)/uMass*vec2(1.,.5);float t=uNetz.y,n=min(texture(uWellen,p*.9+vec2(-t*.045,t*.018)).b,texture(uWellen,p*.77+vec2(-t*.02,-t*.027)+.41).b)*2.1;c.rgb*=1.+uNetz.x*(n-.30);c.rgb=min(c.rgb,vec3(c.a));}
vec3 k=mix(uWasser.rgb*12.92,1.055*pow(max(uWasser.rgb,1e-5),vec3(1./2.4))-.055,step(.0031308,uWasser.rgb));o=vec4(mix(c.rgb,k*c.a,uWasser.a),c.a)*unter*uStark;}`;
/* Shader nebenher übersetzen lassen: erst alle anstoßen, dann abwarten, ohne die Seite anzuhalten */
const par = gl.getExtension("KHR_parallel_shader_compile"), stoss = ([a, b]) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, a], [gl.FRAGMENT_SHADER, b]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); } gl.linkProgram(p); return p; };
const fertig = async p => { while (par && !gl.isContextLost() && !gl.getProgramParameter(p, par.COMPLETION_STATUS_KHR)) await new Promise(r => setTimeout(r, 12)); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error("Lurche: " + gl.getProgramInfoLog(p)); const u = {}; for (let i = 0, k = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < k; i++) { const x = gl.getActiveUniform(p, i).name; u[x.replace("[0]", "")] = gl.getUniformLocation(p, x); } return { p, u }; };
/* Die Tiere sind nur 10 bis 150 Punkte lang: doppelt so fein rechnen und beim Auflegen mitteln, sonst flimmern Glanz und Flecken */ const FEIN = 2;
let P = null, warte = null; const leer = gl.createVertexArray(), proben = min(4, gl.getParameter(gl.MAX_SAMPLES)), BILD = new Map();
const programme = () => warte ||= (async () => { const Q = L3.leichteQuellen(), a = [stoss(Q.haut), stoss(Q.auge), stoss([VQ, FQ])], [haut, auge, quad] = await Promise.all(a.map(fertig)); P = { haut, auge, quad }; })();
/* je Art ein Netz, alle Tiere einer Art teilen es sich */
const lade = async L => { await programme(); await Promise.all(L.map(x => Array.isArray(x) ? x[0] : x).map(id => { if (!BILD.has(id)) BILD.set(id, (async () => { const r = await fetch(pfad + id + ".bin"); if (!r.ok) throw Error(id + ": " + r.status); const b = await r.arrayBuffer(), vor = gl.getParameter(gl.VERTEX_ARRAY_BINDING), ab = gl.getParameter(gl.ARRAY_BUFFER_BINDING), B = L3.bild(gl, b, { leicht: true, progs: P }); gl.bindVertexArray(vor); gl.bindBuffer(gl.ARRAY_BUFFER, ab); BILD.get(id).da = B; return B; })().catch(e => { BILD.delete(id); throw e; })); return BILD.get(id); })); };
function neu(id, o = {}, o2) {
  if (typeof o === "number") o = o2 || {}; /* wie bei den Fischen: neu(id, px, {…}) */ const bild = BILD.get(id)?.da; if (!bild) throw Error("Erst laden: " + id); const art = bild.art, k = (art.massstab || 1) / 100, pl = o.platz || [0, 0, 0], nass = !!o.nass, ra = o.raum || { x: [-.2, .2], z: [-.05, .05] };
  const leben = L3.leben(o.saat || 1, { art, geruest: L3.geruest(art), wasser: nass, dreh: o.blick || 0, anfang: o.anfang, raum: { x: ra.x.map(a => a / k), z: ra.z.map(a => a / k) }, boden: o.boden ? (x, z) => o.boden(x * k, z * k) / k : undefined });
  const A = art.gelenke.achse, frosch = art.bauart === "frosch", mitte = (A[0][0] + A.at(-1)[0]) / 2, halb = (A.at(-1)[0] - A[0][0]) / 2 + (frosch ? 6 : 2), hoch = art.bauart === "still" ? art.mass * .85 : frosch ? 5.5 : 4;
  return { id, art, leben, bild, k, nass, platz: pl, mitte, halb, hoch, still: art.bauart === "still", laenge: (art.laenge || 5) / 100, deckung: 1, haltung: leben.weiter(1 / 60), zeit: 0, taten: leben.taten,
    schritt(dt) { dt = min(.1, max(0, dt)); this.zeit += dt; this.haltung = leben.weiter(dt); }, tu(n) { leben.tu(n); }, nach(x, z) { leben.nach((x - pl[0]) / k, (z - pl[2]) / k); }, get unterwegs() { return leben.unterwegs; }, get ort() { const p = leben.ort; return [pl[0] + p[0] * k, pl[1], pl[2] + p[1] * k]; }, weg() {} };
}
let Z = null; const frei = () => { if (Z) { gl.deleteFramebuffer(Z.fM); gl.deleteFramebuffer(Z.fT); gl.deleteRenderbuffer(Z.rF); gl.deleteRenderbuffer(Z.rT); gl.deleteTexture(Z.t); Z = null; } };
function zwischen(b, h) {
  if (Z && Z.b >= b && Z.h >= h) return Z; b = ceil(max(b, Z?.b || 0) / 64) * 64; h = ceil(max(h, Z?.h || 0) / 64) * 64; frei();
  const puffer = f => { const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, proben, f, b, h); return r; }, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, b, h); for (const [k, w] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, w);
  Z = { b, h, t, rF: puffer(gl.RGBA8), rT: puffer(gl.DEPTH_COMPONENT16), fM: gl.createFramebuffer(), fT: gl.createFramebuffer() };
  gl.bindFramebuffer(gl.FRAMEBUFFER, Z.fM); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, Z.rF); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, Z.rT); gl.bindFramebuffer(gl.FRAMEBUFFER, Z.fT); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.bindRenderbuffer(gl.RENDERBUFFER, null); return Z;
}
function merke() {
  const g = n => gl.getParameter(gl[n]), an = ["BLEND", "DEPTH_TEST", "CULL_FACE", "SCISSOR_TEST"].map(n => [gl[n], gl.isEnabled(gl[n])]), p = g("CURRENT_PROGRAM"), va = g("VERTEX_ARRAY_BINDING"), fz = g("DRAW_FRAMEBUFFER_BINDING"), fl = g("READ_FRAMEBUFFER_BINDING"), vp = g("VIEWPORT"), sc = g("SCISSOR_BOX"), ak = g("ACTIVE_TEXTURE"), tm = g("DEPTH_WRITEMASK"), cl = g("COLOR_CLEAR_VALUE"), bl = ["BLEND_SRC_RGB", "BLEND_DST_RGB", "BLEND_SRC_ALPHA", "BLEND_DST_ALPHA"].map(g), tx = [0, 1].map(i => { gl.activeTexture(gl.TEXTURE0 + i); return g("TEXTURE_BINDING_2D"); });
  return () => { gl.useProgram(p); gl.bindVertexArray(va); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, fz); gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fl); gl.viewport(...vp); gl.scissor(...sc); tx.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); }); gl.activeTexture(ak); gl.depthMask(tm); gl.clearColor(...cl); gl.blendFuncSeparate(...bl); for (const [n, w] of an) w ? gl.enable(n) : gl.disable(n); };
}
function male(T, s) {
  T = T.filter(t => t.deckung > .01); if (!P || !T.length || gl.isContextLost()) return; const B = gl.drawingBufferWidth, H = gl.drawingBufferHeight, kp = s.kipp ?? .16, ck = cos(kp), sk = sin(kp), m = s.mass, F = [], hi = s.himmel || [1, 1, 1], so = s.sonne || [1, 1, 1];
  /* Rechteck je Tier (y von unten). Tiere gleicher Umgebung, deren Rechtecke sich überlappen, teilen sich ein Zwischenbild */
  for (const t of T) { const h = t.haltung, k = t.k, d = t.leben.dreh, [ox, , oz] = t.ort, y = t.platz[1] + h.y * k, c = t.still ? 0 : t.mitte * k, mx = ox + cos(d) * c, mz = oz - sin(d) * c, px = s.null[0] + mx * m, py = H - s.null[1] + (y * ck - mz * sk) * m, lx = (abs(cos(d)) * t.halb + 3.5) * k * m + 3, ly = (abs(sin(d)) * sk * t.halb + t.hoch) * k * m + 3, q = [max(0, floor(px - lx)), max(0, floor(py - ly)), min(B, ceil(px + lx)), min(H, ceil(py + ly))]; if (q[2] > q[0] && q[3] > q[1]) F.push({ q, nass: t.nass, deckung: t.deckung, T: [{ t, mx, mz, d }] }); }
  if (!F.length) return; const fl = q => (q[2] - q[0]) * (q[3] - q[1]);
  for (let i = 0; i < F.length; i++) for (let j = i + 1; j < F.length; j++) { const a = F[i], b = F[j], u = [min(a.q[0], b.q[0]), min(a.q[1], b.q[1]), max(a.q[2], b.q[2]), max(a.q[3], b.q[3])]; if (a.nass === b.nass && a.deckung === b.deckung && fl(u) < (fl(a.q) + fl(b.q)) * 1.35) { a.q = u; a.T.push(...b.T); F.splice(j, 1); i = -1; break; } }
  const zurueck = merke(), ziel = gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING), Q = P.quad, u = Q.u, mal = (a, b) => a.map((x, i) => x * b[i]);
  const legen = (art, q, nass) => { gl.useProgram(Q.p); gl.bindVertexArray(leer); gl.uniform1i(u.uArt, art); gl.uniform4f(u.uOrt, q[0], q[1], q[2] - q[0], q[3] - q[1]); gl.uniform1f(u.uLinie, nass ? max(0, s.linie ?? 0) : -1); };
  gl.disable(gl.SCISSOR_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.viewport(0, 0, B, H); gl.useProgram(Q.p); gl.uniform2f(u.uGr, B, H); gl.uniform2f(u.uNull, s.null[0], H - s.null[1]); gl.uniform1f(u.uMass, m); gl.uniform1i(u.uBild, 0); gl.uniform1i(u.uWellen, 1);
  /* weicher Schatten am Boden, je höher das Tier, desto breiter und schwächer */
  const hell = min(1, (so[0] + so[1] + so[2]) / 3); for (const f of F) for (const { t, mx, mz, d } of f.T) { const k = t.k, g = t.platz[1], ab = max(0, t.haltung.y - (t.y0 ??= t.haltung.y)) * k, st = (t.nass ? .20 + .25 * hell : .42 + .18 * hell) * exp(-ab * 14) * t.deckung; if (st < .03 || t.still && t.id !== "grasfrosch-laich") continue; const L = (t.halb - (t.art.bauart === "frosch" ? 6 : 2.5)) * k * m, br = 1.7 * k * m, rx = abs(cos(d)) * L + br + ab * m * .4, ry = (abs(sin(d)) * L + br) * (sk + .10) + 1, x = s.null[0] + mx * m, y = H - s.null[1] + (g * ck - mz * sk) * m; gl.uniform1f(u.uStark, st); legen(1, [x - rx, y - ry, x + rx, y + ry], t.nass); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  for (const f of F) {
    const q = f.q, b = q[2] - q[0], h = q[3] - q[1]; gl.activeTexture(gl.TEXTURE0); const z = zwischen(b * FEIN, h * FEIN), bz = b * FEIN, hz = h * FEIN; gl.bindTexture(gl.TEXTURE_2D, null); gl.bindFramebuffer(gl.FRAMEBUFFER, z.fM); gl.viewport(0, 0, bz, hz); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, bz, hz); gl.depthMask(true); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.SCISSOR_TEST);
    f.T.sort((a, c) => a.mz - c.mz); for (const { t } of f.T) {
      /* Parallele Sicht, um kipp von oben. Das Tier rechnet in eigenen Einheiten, k bringt sie in Meter */
      const k = t.k, X = 2 * m / b, Y = 2 * m / h, [px, py, pz] = t.platz, x0 = (s.null[0] - q[0]) / b * 2 - 1, y0 = (H - s.null[1] - q[1]) / h * 2 - 1, V = new Float32Array([X * k, 0, 0, 0, 0, Y * ck * k, -sk * k, 0, 0, -Y * sk * k, -ck * k, 0, x0 + X * px, y0 + Y * (py * ck - pz * sk), -(py * sk + (pz - (f.T[0].mz + f.T.at(-1).mz) / 2) * ck), 1]);
      Object.assign(t.bild, t.nass ? { nass: 1, sf: mal([1.35, 1.42, 1.20], so), himmel: mal([.42, .56, .52], hi), grund: mal([.17, .18, .12], hi), truebe: mal([.070, .135, .105], hi), hell: .95 } : { nass: 0, sf: mal([1.45, 1.36, 1.20], so), himmel: mal([.46, .52, .54], hi), grund: mal([.14, .13, .08], hi), hell: .95 }, { sonne: v.e([.28, 1, .42]), zeit: t.zeit });
      t.bild.zeichne(t.haltung, { V, auge: [t.haltung.x, t.haltung.y + sk * 900, t.haltung.z + ck * 900] }, { fb: z.fM, w: bz, h: hz }); }
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, z.fM); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, z.fT); gl.blitFramebuffer(0, 0, bz, hz, 0, 0, bz, hz, gl.COLOR_BUFFER_BIT, gl.NEAREST); gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]);
    gl.bindFramebuffer(gl.FRAMEBUFFER, ziel); gl.viewport(0, 0, B, H); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, f.nass && s.wellen || null); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, z.t); legen(0, q, f.nass); gl.uniform1f(u.uStark, f.deckung); gl.uniform4f(u.uWasser, ...(f.nass && s.wasser || [0, 0, 0]), f.nass ? s.dunst ?? .26 : 0); gl.uniform2f(u.uNetz, f.nass && s.wellen ? s.netz ?? .45 : 0, s.zeit || 0); gl.uniform2f(u.uTeil, bz / z.b, hz / z.h); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  zurueck();
}
return { lade, neu, male, weg() { frei(); gl.deleteVertexArray(leer); for (const b of BILD.values()) b.da?.weg(); BILD.clear(); } };
};

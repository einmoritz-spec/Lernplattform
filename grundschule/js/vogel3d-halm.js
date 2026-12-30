/* Singvögel am senkrechten Halm: seitlich landen, sich mit gespreizten Beinen festhalten, klettern, die Seite wechseln, singen, auffliegen.
   Vorlage sind Fotos von Rohrsängern: Der Halm läuft an der Flanke vorbei, der Bauch hängt frei. Das Bein auf der Halmseite ist angewinkelt und greift oben,
   das andere ist gestreckt und greift tiefer. Der Körper steht schräg, der Kopf bleibt waagerecht, der Schwanz hängt fast senkrecht.
     const L = Vogel3D.amHalm(saat, { art, r, fuss, neig, von, bis, landen, treu })   art = B.art
       treu: wechselt nicht von selbst die Seite · r Halbmesser des Halms, fuss wie tief unter dem Vogel der Halm steht (Einheiten des Modells, 1 = HALM.cm(art) cm), neig Schräge [x, z]
     L.weiter(s) → Haltung für B.zeichne · L.tu(name) · L.taten · L.punkt(y) → [x, y, z] Mitte des Halms in Höhe y
     L.greif → Höhe zwischen den Füßen (Griffpunkt) · L.seite 1 rechts, -1 links · L.da false, solange er in der Luft ist · L.halm Auslenkung (für die Landschaft)
   Alles, was Kopf und Gefieder tun (schauen, singen, putzen ...), kommt aus Vogel3D.leben und wird hier nur an den Halm gesetzt.
     const Z = Vogel3D.halmBild(gl) zeichnet den Halm mit Knoten, Z.zeichne({ V, auge, uL, sonne }, punkte, { r, farbe }) */
(() => {
"use strict";
const { v, q, auf, mi, klemm, schlag, leben } = Vogel3D, { sin, cos, PI, exp, abs, min, max, hypot, atan2 } = Math;
class Feder { constructor(w, f, d) { this.w = this.z = w; this.t = 0; this.f = f; this.d = d; } los(dt) { const o = 2 * PI * this.f; this.t += (o * o * (this.z - this.w) - 2 * this.d * o * this.t) * dt; this.w += this.t * dt; return this.w; } }
const EIGEN = { singen: 0, putzen: .12, ruhen: -.10, picken: 0 };
function amHalm(saat = 1, wahl = {}) {
  let s = saat * 6151 + 29; const zz = () => (s = s * 16807 % 2147483647) / 2147483647, zw = (a, b) => a + (b - a) * zz();
  const art = wahl.art, W = art.wesen || {}, R = wahl.r ?? .30, FUSS = wahl.fuss ?? 70, NEIG = wahl.neig || [0, 0], VON = wahl.von ?? -5, BIS = wahl.bis ?? 5, RU = art.RUMPF || [1, 1, 1], BB = art.bein;
  /* Lage der Hüfte zum Halm: vor dem Bauch und seitlich, so weit, dass er die Flanke gerade berührt */
  const VOR = .95 * RU[0], SEIT = 1.20 * RU[2] + R * .8, TILT = W.halmneig ?? .60, HOCH = art.HUEFTE[1] + (BB - 1) * 2.35;
  const L = leben(saat, { art: { ...art, wesen: { ...W, wippen: 0, gewichte: { ...W.gewichte, huepfen: 0, laufen: 0, strecken: 0, knicksen: 0, ruhen: .5, picken: .5 * (W.gewichte?.picken ?? 2) } } } });
  /* Halm: gibt unter dem Gewicht nach und schwingt nach. Je schwerer der Vogel, desto tiefer */
  const schwer = klemm((art.laenge_cm / 13) ** 3, .5, 3), HX = new Feder(0, 1.25 / schwer ** .25, .13), HZ = new Feder(0, 1.25 / schwer ** .25, .13); let T = 0;
  const biege = y => { const k = klemm((y + FUSS) / FUSS, 0, 1.4); return k * k; }, punkt = y => { const b = biege(y); return [HX.w * b + NEIG[0] * y, y, HZ.w * b + NEIG[1] * y]; }, richt = y => v.e(v.p(punkt(y + .5), punkt(y - .5), -1));
  /* Zustand: seite des Vogels, auf der der Halm liegt, dreh Blickrichtung, h Höhe der Hüfte, g Greifhöhen [rechter Fuß, linker Fuß] */
  let seite = wahl.seite || (zz() < .5 ? 1 : -1), dreh = wahl.dreh ?? 0; const OBEN = -.55, UNTEN = -.62 - 1.32 * BB, h0 = 2.0;
  const griffe = (h, se) => [0, 1].map(i => h + ((i ? -1 : 1) === se ? OBEN : UNTEN));
  let hoehe = h0, g = griffe(hoehe, seite), schritt = null, wendung = null, flug = null, plan = [], naechste = zw(2, 4), H = null, tatname = "";
  const FH = new Feder(hoehe, 4.2, .85), FT = new Feder(TILT, 4, .75), FY = new Feder(dreh, 3.2, .85), FS = new Feder(seite, 3.6, .95), FW = new Feder(0, 7, .8), FR = new Feder(0, 4, .7);
  const klettere = (d, n = 3) => { plan.push({ art: "klettern", d, n }); };
  function starteSchritt(p) { const auf1 = p.d > 0, obenI = seite > 0 ? 0 : 1; /* beim Hinaufklettern greift zuerst der obere Fuß, beim Hinunter der untere */ const i = (p.k || 0) % 2 === 0 === auf1 ? obenI : 1 - obenI; schritt = { i, von: g[i], nach: g[i] + p.d, t: 0, d: zw(.15, .21) }; p.k = (p.k || 0) + 1; }
  function los(n, w) { /* w: beim Klettern { d, n } Weite und Zahl der Griffe */
    tatname = n; if (n === "klettern" && w) klettere(w.d, w.n); else if (n === "klettern") klettere(zw(.9, 1.25), 2 + zz() * 3 | 0); else if (n === "hinunter") klettere(-zw(.8, 1.1), 2 + zz() * 2 | 0);
    else if (n === "wechseln") plan.push({ art: "wechseln" }); else if (n === "auffliegen") plan.push({ art: "auffliegen" }); else if (n === "landen") { plan = []; flug = { t: 0, ph: 0, rein: true }; } else L.tu(n);
  }
  /* Flugbahn: im flachen Bogen seitlich heran, das letzte Stück steil aufgerichtet und gebremst */
  const bahn = (u, f) => { /* u 0 fern bis 1 am Halm */ const a = f.w, e = 1 - u, weit = 46 * e * (.55 + .45 * e); return [-cos(a) * weit, (f.tief ?? -5) * sin(e * PI * .5) * e + 3.2 * sin(PI * min(1, e * 1.6)) * e, sin(a) * weit]; };
  if (wahl.landen) flug = { t: 0, ph: 0, rein: true };
  function weiter(dt0) {
    const dt = min(.05, dt0); if (!(dt > 0)) return H || rechne(1e-4); const n = max(1, Math.ceil(dt * 240)); for (let i = 0; i < n; i++) H = rechne(dt / n); return H;
  }
  function rechne(dt) {
    T += dt; const wind = wahl.wind ?? 1; let da = !flug || flug.sitzt;
    /* Der Körper hängt neben dem Halm: Er zieht ihn zu sich */
    const last = da ? .55 * schwer : 0, hin = q.dreh(q.a(0, 1, 0, FY.w), [-VOR * .4, 0, -SEIT * FS.w]); HX.z = hin[0] * last + wind * (.25 * sin(T * .9) + .12 * sin(T * 2.3 + 1)); HZ.z = hin[2] * last * .6 + wind * .12 * sin(T * 1.1 + 2); HX.los(dt); HZ.los(dt);
    /* Plan abarbeiten */
    if (da && !flug) {
      if (schritt) { schritt.t += dt / schritt.d; const u = min(1, schritt.t); g[schritt.i] = mi(schritt.von, schritt.nach, auf(0, 1, u)); if (u >= 1) schritt = null; FH.z = (g[0] + g[1]) / 2 - (OBEN + UNTEN) / 2; }
      else if (wendung) { wendung.t += dt / .36; const u = wendung.t; if (u >= 1) { wendung = null; g = griffe(FH.z, seite); HX.t += 2.2 * cos(dreh); } }
      else if (plan.length) { const p = plan[0]; if (p.art === "klettern") { const ziel = FH.z + p.d; if (p.n-- > 0 && ziel < BIS + h0 && ziel > VON + h0 || (p.k || 0) % 2) starteSchritt(p); else plan.shift(); } else if (p.art === "wechseln") { plan.shift(); wendung = { t: 0 }; seite = -seite; dreh += PI * (zz() < .5 ? 1 : -1); FS.z = seite; FY.z = dreh; } else { plan.shift(); flug = { t: 0, ph: 0, raus: true, w: -(dreh + zw(-.3, .3)) }; HX.t -= 5 * cos(dreh); } }
      else if (!wahl.still && (naechste -= dt) < 0) { const x = zz(); if (/^(singen|putzen|ruhen)$/.test(L.tat)) naechste = 1; else { los(x < .52 ? (FH.z > h0 + (BIS + VON) / 2 + 1 ? "hinunter" : "klettern") : x < .72 && !wahl.treu ? "wechseln" : x < .86 ? "hinunter" : "klettern"); naechste = zw(3, 7); } }
    }
    const l = L.weiter(dt), tat = L.tat, h = Object.assign(Vogel3D.haltung(), l);
    /* Anflug und Abflug */
    let weg = [0, 0, 0], frei = 0, bremst = 0, offen = 0;
    if (flug) { const f = flug; f.t += dt; const D = f.rein ? 1.25 : 1.1; let u = min(1, f.t / D); if (f.w === undefined) f.w = dreh; f.ph += dt * (W.schlag || 15) * 2 * PI * (f.rein ? 1 + .15 * auf(.7, .95, u) : 1);
      if (f.rein) { const e = auf(0, 1, u) * .35 + u * .65; weg = bahn(min(1, e), f); frei = 1 - auf(.93, 1, u); bremst = auf(.60, .86, u); offen = 1;
        if (u >= 1) { /* Aufprall: Halm schlägt in Flugrichtung aus, der Körper federt durch, die Flügel falten sich */ HX.t += cos(dreh) * 13 * schwer ** .5; HZ.t -= sin(dreh) * 13; FT.t -= 3.2; FH.t -= 5; FR.t += 2.5 * seite; FW.w = 1; FW.z = 0; flug = null; frei = 0; naechste = zw(1.2, 2.5); da = true; g = griffe(FH.z, seite); } }
      else { const hock = auf(0, .10, u) * (1 - auf(.10, .16, u)), v0 = auf(.12, 1, u); h.duck += .5 * hock; weg = [cos(f.w) * 52 * v0 * (.4 + .6 * v0), 9 * v0 - 2 * sin(PI * min(1, v0 * 2.5)) * .6, -(sin(f.w) * 52 * v0 * (.4 + .6 * v0))]; frei = auf(.12, .20, u); offen = auf(.09, .14, u); f.sitzt = u < .12; if (u >= 1) { f.weg = true; frei = 1; } }
      da = !frei; }
    for (const x of [FH, FT, FY, FS, FW, FR]) x.los(dt);
    const sing = tat === "singen" ? .10 : EIGEN[tat] || 0; FT.z = TILT + sing + (W.halmsing && tat === "singen" ? W.halmsing : 0);
    /* Körper an den Halm setzen */
    const y = FH.w, U = richt(y), hop = wendung ? sin(PI * min(1, wendung.t)) : 0, rd = q.a(0, 1, 0, FY.w), P = punkt(y), se = FS.w;
    h.dreh = FY.w + .10 * se; h.nick = l.nick * .6 + mi(FT.w, mi(-.32, .95, bremst), flug && flug.rein ? 1 : frei) + (h.flug || 0); h.roll = l.roll + FR.w - .16 * se * (1 - frei) + .5 * hop * se; /* Halm schräg: der Vogel kippt mit */ const vorn = q.dreh(q.a(0, 1, 0, -h.dreh), U); h.nick -= vorn[0] * .8 * (1 - frei); h.roll += vorn[2] * .8 * (1 - frei);
    const lage = q.dreh(q.a(0, 1, 0, h.dreh), [-VOR - art.HUEFTE[0] - .35 * hop, 0, -SEIT * (abs(se) < .3 ? .3 : 1) * Math.sign(se || 1) * min(1, .4 + abs(se))]);
    h.x = P[0] + lage[0] + weg[0]; h.z = P[2] + lage[2] + weg[2]; h.y = y - HOCH + weg[1] + .5 * hop; h.duck = l.duck * .5; h.bodenlos = true;
    h.schwanz = l.schwanz - .10 * (1 - frei) + .35 * bremst * frei; h.schwanzs = l.schwanzs + FS.t * .02; h.hals = l.hals - .15 * (1 - frei); h.halsv = l.halsv + .60 * (1 - frei); /* Kopf vor, sonst steht die Brust über die Kehle hinaus */
    /* Füße */
    const Bk = q.mal(q.mal(rd, q.a(0, 0, 1, h.nick + art.haltung)), q.a(1, 0, 0, h.roll)), huefte = [h.x + art.HUEFTE[0], h.y + HOCH - h.duck, h.z];
    h.fuss = [0, 1].map(i => { const si = i ? -1 : 1, kn = v.p(huefte, q.dreh(Bk, [art.KNIE[0] - art.HUEFTE[0], art.KNIE[1] - art.HUEFTE[1], art.KNIE[2] * si])), yy = g[i] + (wendung ? mi(0, griffe(FH.z, seite)[i] - g[i], auf(.1, .9, wendung.t)) : 0), M = punkt(yy), u = richt(yy); let n = v.p(kn, M, -1); n = v.e(v.p(n, u, -v.k(n, u)));
      const t = v.x(u, n), los1 = schritt && schritt.i === i ? sin(PI * min(1, schritt.t)) : hop, ab = max(los1, frei); let p = v.p(M, n, R + .09 + .42 * los1);
      if (frei) { const vorn1 = q.dreh(q.a(0, 1, 0, h.dreh), [1, 0, 0]), a = v.p(kn, v.p(v.m(vorn1, mi(-1.6, 1.5, bremst)), [0, mi(-.15, -1.1, bremst), 0])); p = v.mi(p, a, frei); }
      const F = [p[0], p[1] - .16, p[2], h.dreh, frei > .5 ? mi(1.2, .25, bremst) : 0]; if (frei < .5) F.halm = { m: v.p(M, v.m(n, frei ? v.k(v.p(p, M, -1), n) - R - .09 : .42 * los1)), u, n, t, r: R, um: v.k(t, q.dreh(q.a(0, 1, 0, h.dreh), [1, 0, 0])) > 0 ? 1 : -1, zu: 1 - .55 * ab }; return F; });
    /* Flügel */
    if (offen || FW.w > .02) { const an = offen || 0, s2 = schlag(flug ? flug.ph : 0, h), k = flug ? an : 0; for (const n of ["fl", "fr"]) h[n] = max(l[n], k ? s2[n] * k : .75 * max(0, FW.w)); for (const n of ["sl", "sr"]) h[n] = k ? s2[n] * k + .25 * bremst : .55 * max(0, FW.w); if (k) { h.vl = s2.vl; h.vr = s2.vr; h.schwirr = k > .5 && (W.schlag || 15) >= 10 ? 1 : 0; h.phase = flug.ph; } h.faecher = max(l.faecher, .28 * k + .7 * bremst * k + .5 * max(0, FW.w)); h.kd = l.kd * (1 - k); h.kn = mi(l.kn, .02, k); }
    /* gelenke() nimmt bei schwirr die Grundhaltung heraus, sie steckt hier schon in nick */ if (h.schwirr) h.nick += art.haltung * .85 * (1 - frei);
    if (offen) h.schnabel = min(h.schnabel || 0, .05); h.weg = !!(flug && flug.weg); return h;
  }
  return { weiter, tu: los, punkt, get tat() { return flug ? flug.rein ? "landen" : "auffliegen" : schritt || plan.length ? "klettern" : wendung ? "wechseln" : L.tat; }, get da() { return !flug || !!flug.sitzt; }, get fliegt() { return !!flug; }, get weg() { return !!flug?.weg; }, get greif() { return (g[0] + g[1]) / 2; }, get seite() { return seite; }, get halm() { return [HX.w, HZ.w]; }, get stillstand() { return wahl.still; }, set stillstand(x) { wahl.still = x; L.stillstand = x; }, get H() { return H; }, taten: ["klettern", "hinunter", "wechseln", "landen", "auffliegen", "singen", "schauen", "putzen", "schuetteln", "picken", "ruhen", "warnen"] };
}
/* ---------- Der Halm als runder Stängel mit Knoten und Blattscheiden ---------- */
const VS = `#version 300 es
precision highp float;layout(location=0)in vec3 a;layout(location=1)in vec3 b;layout(location=2)in vec2 c;uniform mat4 V;out vec3 p,n;out vec2 k;void main(){p=a;n=b;k=c;gl_Position=V*vec4(a,1.);}`, FS = `#version 300 es
precision highp float;in vec3 p,n;in vec2 k;out vec4 o;uniform mat4 uL;uniform highp sampler2DShadow uS;uniform vec3 uSonne,A,F1,F2;uniform vec3 uE;uniform float uH;
float hs(vec2 x){return fract(sin(dot(x,vec2(41.3,289.1)))*43758.5);}float n2(vec2 x){vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
vec3 ton(vec3 c){float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.86);float m=max(c.r,max(c.g,c.b));c*=(1.-exp(-m*1.15))/max(m,1e-4);c=pow(clamp(c,0.,1.),vec3(1./2.2));return mix(c,c*c*(3.-2.*c),.5);}
void main(){vec3 N=normalize(n),E=normalize(A-p),s=(uL*vec4(p+N*.05,1.)).xyz*.5+.5;s.z-=.0015;float sch=1.;if(s.z<1.&&all(greaterThan(s.xy,vec2(.01)))&&all(lessThan(s.xy,vec2(.99)))){sch=0.;for(int i=0;i<6;i++){float f=float(i),r=sqrt((f+.5)/6.)*.004;sch+=texture(uS,vec3(s.xy+vec2(cos(f*2.4),sin(f*2.4))*r,s.z));}sch/=6.;}
float g=n2(vec2(k.x*26.,k.y*.7))*.5+n2(vec2(k.x*60.,k.y*1.9))*.3+n2(vec2(k.x*9.,k.y*.25))*.4;vec3 c=mix(F2,F1,smoothstep(.2,.9,g));float q=abs(fract(k.y/uH)-.5)*uH;c*=mix(.62,1.,smoothstep(.02,.16,q));c*=1.-.25*exp(-max(0.,q-.1)*1.1)*step(.5,fract(k.y/uH));c=mix(c,vec3(.10,.08,.06),.45*smoothstep(.70,.86,n2(vec2(k.x*7.+3.,k.y*2.3))));
float d=clamp((dot(N,uSonne)+.12)/1.12,0.,1.);vec3 l=vec3(1.75,1.66,1.52)*d*sch+mix(vec3(.20,.19,.13),vec3(.52,.57,.60),N.y*.5+.5+.25*abs(N.x));float gl0=pow(max(0.,dot(N,normalize(E+uSonne))),38.)*.35*sch;o=vec4(ton(c*l+gl0),1.)*(1.-smoothstep(uE.x,uE.y,abs(k.y-uE.z)));}`;
function halmBild(gl, m = 90, k = 14) {
  const p = gl.createProgram(); for (const [t, x] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const h = gl.createShader(t); gl.shaderSource(h, x); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); }
  const A = new Float32Array((m + 1) * (k + 1) * 8), D = []; for (let i = 0; i < m; i++) for (let j = 0; j < k; j++) { const a = i * (k + 1) + j; D.push(a, a + 1, a + k + 1, a + 1, a + k + 2, a + k + 1); }
  const vao = gl.createVertexArray(), b = gl.createBuffer(), e = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, A.byteLength, gl.DYNAMIC_DRAW); [[0, 3, 0], [1, 3, 12], [2, 2, 24]].forEach(([i, n, o]) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 32, o); }); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(D), gl.STATIC_DRAW); gl.bindVertexArray(null);
  const lin = c => c.map(x => (x / 255) ** 2.2);
  return { /* rand [ab, bis, Mitte]: weich auslaufende Enden · punkt(y) Mitte in Höhe y, von unten bis oben. knoten Abstand der Knoten, spitz 0..1 wie dünn er oben wird */
    zeichne({ V, auge, uL, sonne }, punkt, { r = .3, unten = -20, oben = 20, knoten = 13, spitz = 0, rand = [1e4, 2e4, 0], farbe = [214, 184, 128], dunkel = [150, 118, 74] } = {}) {
      let o = 0; for (let i = 0; i <= m; i++) { const t = i / m, y = mi(unten, oben, t), P = punkt(y), U = v.e(v.p(punkt(y + .2), punkt(y - .2), -1)), X = v.e(v.x(U, [0, 0, 1])), Z = v.x(X, U), w = abs((y / knoten - Math.floor(y / knoten)) - .5) * knoten, rr = r * (1 - spitz * t) * (1 + .16 * exp(-w * w * 40)); for (let j = 0; j <= k; j++) { const a = j / k * 2 * PI, n = v.p(v.m(X, cos(a)), Z, sin(a)), q0 = v.p(P, n, rr); A.set([...q0, ...n, j / k, y], o); o += 8; } }
      gl.useProgram(p); gl.uniformMatrix4fv(u.V, false, V); gl.uniformMatrix4fv(u.uL, false, uL); gl.uniform1i(u.uS, 1); gl.uniform3fv(u.uSonne, sonne); gl.uniform3fv(u.A, auge); gl.uniform3fv(u.F1, lin(farbe)); gl.uniform3fv(u.F2, lin(dunkel)); gl.uniform1f(u.uH, knoten); gl.uniform3fv(u.uE, rand); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, A); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.drawElements(gl.TRIANGLES, D.length, gl.UNSIGNED_SHORT, 0); gl.bindVertexArray(null);
    }, weg() { gl.deleteProgram(p); gl.deleteBuffer(b); gl.deleteBuffer(e); gl.deleteVertexArray(vao); } };
}
Vogel3D.amHalm = amHalm; Vogel3D.halmBild = halmBild;
})();

/* Pflanzen in 3D: jede Pflanze wird aus Stielen, Blättern und Blüten live gebaut und mit WebGL 2 gezeichnet, ohne Fremdbibliothek und ohne Bilddateien.
   Jede Art ist ein Datenblatt js/pflanzen3d/<id>.js, Anleitung: tools/pflanze3d/LIES_MICH.md.
     Pflanze3D.art(id, a)              meldet eine Art an
     Pflanze3D.baue(id, q, fein)       baut das Netz (fein 1 aus der Nähe, um .4 für die Startseite), rechnet ohne Grafikkarte
     Pflanze3D.bild(gl, bau)           bringt es auf die Grafikkarte: .zeichne(kamera, ziel), .weg()
     Pflanze3D.kamera(bau, gier, neig) Blick auf die ganze Pflanze
   Maße in cm, y nach oben, z zum Betrachter, x nach rechts. Der Fuß steht im Ursprung. */
globalThis.Pflanze3D = (() => {
"use strict";
/* ---------- Rechnen ---------- */
const { sin, cos, min, max, abs, PI, sqrt, hypot, atan2, floor, round, pow } = Math, TAU = PI * 2, GOLD = 2.39996323;
const klemm = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mi = (a, b, t) => a + (b - a) * t, weich = (a, b, x) => { x = klemm((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const v = { p: (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s], m: (a, s) => [a[0] * s, a[1] * s, a[2] * s], k: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], x: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l: a => hypot(a[0], a[1], a[2]), e: a => { const l = hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, mi: (a, b, t) => [mi(a[0], b[0], t), mi(a[1], b[1], t), mi(a[2], b[2], t)] };
/* p um die Achse k (Länge 1) um w drehen */
const dreh = (p, k, w) => { const c = cos(w), s = sin(w), d = v.k(k, p) * (1 - c), x = v.x(k, p); return [p[0] * c + x[0] * s + k[0] * d, p[1] * c + x[1] * s + k[1] * d, p[2] * c + x[2] * s + k[2] * d]; };
const wuerfel = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
/* ---------- Farben: "#rrggbb" oder [r, g, b] von 0 bis 1, immer sRGB ---------- */
const farben = new Map(), F = f => { if (typeof f !== "string") return f; let c = farben.get(f); if (!c) farben.set(f, c = [1, 3, 5].map(i => parseInt(f.slice(i, i + 2), 16) / 255)); return c; };
const misch = (a, b, t) => v.mi(F(a), F(b), klemm(t)), hell = (f, t) => misch(f, [1, .99, .93], t), dunkel = (f, t) => misch(f, [.06, .10, .08], t);
/* Verlauf über mehrere Farben */
const verlauf = (L, u) => { if (!Array.isArray(L) || typeof L[0] === "number") return F(L); const x = klemm(u) * (L.length - 1), i = min(L.length - 2, floor(x)); return i < 0 ? F(L[0]) : misch(L[i], L[i + 1], x - i); };

/* ---------- Ort und Richtung: { p Punkt, T vorwärts, N Oberseite }, S = T × N zeigt zur Seite ---------- */
const ort = (p, T, hin = [0, 1, 0]) => { T = v.e(T); let N = v.p(hin, T, -v.k(hin, T)); if (v.l(N) < 1e-3) { const h = abs(T[0]) < .9 ? [1, 0, 0] : [0, 0, 1]; N = v.p(h, T, -v.k(h, T)); } return { p, T, N: v.e(N) }; };
const S = r => v.x(r.T, r.N);
/* Ort um seine Achse drehen, zur Oberseite hin kippen, zur Seite schwenken, verschieben (entlang T, N, S) */
const rolle = (r, w) => ({ p: r.p, T: r.T, N: dreh(r.N, r.T, w) }), kippe = (r, w) => { const s = S(r); return { p: r.p, T: dreh(r.T, s, w), N: dreh(r.N, s, w) }; }, schwenke = (r, w) => ({ p: r.p, T: dreh(r.T, r.N, w), N: r.N }), schiebe = (r, t, n = 0, s = 0) => ({ p: v.p(v.p(v.p(r.p, r.T, t), r.N, n), S(r), s), T: r.T, N: r.N });
/* Von einer Achse (T) im Winkel w abgehen, a = Richtung rundherum. Die Oberseite zeigt zur Achse */
const abgang = (r, a, w, ab = 0) => { const s = S(r), R = v.p(v.m(r.N, cos(a)), s, sin(a)); return { p: v.p(r.p, R, ab), T: v.e(v.p(v.m(r.T, cos(w)), R, sin(w))), N: v.e(v.p(v.m(r.T, sin(w)), R, -cos(w))) }; };

/* Bahn durch Punkte (weiche Kurve). bei(u) → Ort, l = Länge. Die Oberseite dreht sich nicht von selbst */
function bahn(P, hin = [0, 0, 1], K = 32) {
  const n = P.length - 1, an = u => { const x = klemm(u) * n, i = min(n - 1, floor(x)), t = x - i, a = P[max(0, i - 1)], b = P[i], c = P[i + 1], d = P[min(n, i + 2)], q = [0, 0, 0]; for (let k = 0; k < 3; k++) q[k] = .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t); return q; };
  const M = max(16, n * 8), roh = [], L = [0]; for (let i = 0; i <= M; i++) { roh.push(an(i / M)); if (i) L.push(L[i - 1] + v.l(v.p(roh[i], roh[i - 1], -1))); } const l = L[M];
  /* gleichmäßig nach Länge */
  const O = []; let j = 0; for (let i = 0; i <= K; i++) { const z = l * i / K; while (j < M - 1 && L[j + 1] < z) j++; O.push({ p: v.mi(roh[j], roh[j + 1], klemm((z - L[j]) / (L[j + 1] - L[j] || 1))) }); }
  let N = null; O.forEach((o, i) => { o.T = v.e(v.p(O[min(K, i + 1)].p, O[max(0, i - 1)].p, -1)); N = N ? v.e(v.p(N, o.T, -v.k(N, o.T))) : ort(o.p, o.T, hin).N; o.N = N; });
  return { l, bei(u) { const x = klemm(u) * K, i = min(K - 1, floor(x)), t = x - i, a = O[i], b = O[i + 1]; const T = v.e(v.mi(a.T, b.T, t)); let N = v.mi(a.N, b.N, t); N = v.e(v.p(N, T, -v.k(N, T))); return { p: v.mi(a.p, b.p, t), T, N }; } };
}
/* Stiel von a in Richtung ri, Länge l, neigt sich zur Seite und lässt am Ende den Kopf hängen (nick im Bogenmaß) */
function stengel(a, ri, l, { bieg = 0, zu = [1, 0, 0], nick = 0, ab = .75, wackel = 0, z = () => .5 } = {}) { const P = [a]; let T = v.e(ri), p = a; const k0 = v.x(T, v.e(zu)), k = v.l(k0) > .01 ? v.e(k0) : [0, 0, 1], n = abs(nick) > 1 ? 48 : 10; for (let i = 1; i <= n; i++) { const u = i / n, w = bieg / n + (u > ab ? nick / (n * (1 - ab)) : 0); T = dreh(T, k, w); if (wackel) T = v.e(v.p(T, [z() - .5, 0, z() - .5], wackel)); p = v.p(p, T, l / n); P.push(p); } return bahn(P, [0, 0, 1], abs(nick) > 1 ? 96 : 32); }

/* ---------- Umrisse: halbe Breite 0..1 entlang der Länge ---------- */
const FORM = {
  ei: u => pow(sin(PI * pow(u, .72)), .8), lanzett: u => pow(sin(PI * pow(u, .82)), 1.05), linear: u => min(1, u * 9 + .5) * pow(1 - pow(u, 6), .7), gras: u => (.72 + .28 * sin(PI * min(1, u * 1.4))) * pow(1 - pow(u, 2.6), .8), elliptisch: u => pow(sin(PI * u), .7), spatel: u => pow(sin(PI * pow(u, 1.75)), .62) * (.98) + .12 * (1 - u), verkehrt: u => pow(sin(PI * pow(u, 1.45)), .8),
  zunge: u => mi(.42, 1, weich(0, .55, u)) * pow(1 - pow(u, 9), .5), rund: u => pow(u, .5) * pow(1 - pow(u, 4.5), .5) * 1.13, breit: u => pow(u, .42) * pow(1 - pow(u, 10), .5), tropf: u => 1.42 * pow(u, .9) * pow(1 - pow(u, 3), .62), spitz: u => 1.3 * pow(u, .6) * pow(1 - pow(u, 1.8), .95), herz: u => pow(1 - pow(abs(u * 1.06 - .16) / .92, 1.7), .8) || 0,
};

/* ---------- Bau: sammelt Punkte und Dreiecke ----------
   Je Punkt 64 Byte: Lage 3, Normale 3, uv 2, Muster 4 (Art, Anzahl, Stärke, quer oder Halbmesser) als Kommazahlen, dann je 4 Byte: Oberseite + Glanz, Unterseite + Durchlicht, Ader + Flaum, [Verschattung, Flattern, Ton, 0]
   Muster: 0 schlicht · 1 Fiederadern · 2 Längsadern · 3 Adern vom Mittelpunkt · 5 Striche auf Blütenblättern · 6 Schachbrett · 7 Tupfen · 9 Stiel · 10 Stiel mit Rillen · 11 raue Haut, Rinde */
const WORT = 16; const ADER = { nein: 0, fieder: 1, laengs: 2, hand: 3, strich: 5, schach: 6, tupfen: 7, stiel: 9, rillen: 10, rau: 11 };
class Bau {
  constructor(saat = 1, fein = 1) { this.fein = fein; this.z = wuerfel(saat); this.n = 0; this.ni = 0; this.f = new Float32Array(WORT * 4096); this.b = new Uint8Array(this.f.buffer); this.i = new Uint32Array(16384); this.flatter = 0; this.blick = null; }
  /* Hierhin schaut die Nahansicht: die erste gemeldete Blüte zählt */
  merke(p) { this.blick ||= p; }
  /* Zahl der Unterteilungen, je nach Feinheit */
  t(n, wenig = 2) { return max(wenig, round(n * this.fein)); }
  zz(a, b) { return a + (b - a) * this.z(); }
  platz(n, ni) { if ((this.n + n) * WORT > this.f.length) { const g = new Float32Array(max(this.f.length * 2, (this.n + n) * WORT)); g.set(this.f); this.f = g; this.b = new Uint8Array(g.buffer); } if (this.ni + ni > this.i.length) { const g = new Uint32Array(max(this.i.length * 2, this.ni + ni)); g.set(this.i); this.i = g; } }
  /* Gitter aus a × b Punkten. ort(i, j) → Punkt, eig(i, j) → { u, v, q, c, cu, ca }. zu: rundherum geschlossen (letzte Spalte = erste) */
  netz(a, b, ort, eig, m, { zu = false, glanz = .2, durch = .5, flaum = 0, ton = .5, flatter = this.flatter } = {}) {
    this.platz(a * b, (a - 1) * (b - 1) * 6); const o = this.n, f = this.f, y = this.b, P = new Float32Array(a * b * 3), N = new Float32Array(a * b * 3);
    for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const p = zu && j === b - 1 ? null : ort(i, j), k = (i * b + j) * 3; if (p) { P[k] = p[0]; P[k + 1] = p[1]; P[k + 2] = p[2]; } else { const h = i * b * 3; P[k] = P[h]; P[k + 1] = P[h + 1]; P[k + 2] = P[h + 2]; } }
    const drei = (p, q, r) => { const ax = P[q * 3] - P[p * 3], ay = P[q * 3 + 1] - P[p * 3 + 1], az = P[q * 3 + 2] - P[p * 3 + 2], bx = P[r * 3] - P[p * 3], by = P[r * 3 + 1] - P[p * 3 + 1], bz = P[r * 3 + 2] - P[p * 3 + 2], x = ay * bz - az * by, yy = az * bx - ax * bz, z = ax * by - ay * bx; if (x * x + yy * yy + z * z < 1e-16) return; for (const e of [p, q, r]) { N[e * 3] += x; N[e * 3 + 1] += yy; N[e * 3 + 2] += z; } this.i[this.ni++] = o + p; this.i[this.ni++] = o + q; this.i[this.ni++] = o + r; };
    for (let i = 0; i < a - 1; i++) for (let j = 0; j < b - 1; j++) { const p = i * b + j; drei(p, p + 1, p + b); drei(p + 1, p + b + 1, p + b); }
    for (let i = 0; i < a; i++) { const h = i * b * 3; if (zu) { const e = h + (b - 1) * 3; for (let k = 0; k < 3; k++) N[h + k] = N[e + k] = N[h + k] + N[e + k]; }
      const w = abs(P[h] - P[h + 3]) + abs(P[h + 1] - P[h + 4]) + abs(P[h + 2] - P[h + 5]) + (b > 2 ? abs(P[h] - P[h + 6]) + abs(P[h + 1] - P[h + 7]) + abs(P[h + 2] - P[h + 8]) : 1); if (w < 1e-7) { const s = [0, 0, 0]; for (let j = 0; j < b; j++) for (let k = 0; k < 3; k++) s[k] += N[h + j * 3 + k]; for (let j = 0; j < b; j++) for (let k = 0; k < 3; k++) N[h + j * 3 + k] = s[k]; } }
    const by = x => x <= 0 ? 0 : x >= 1 ? 255 : x * 255 + .5 | 0;
    for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const k = i * b + j, e = eig(i, j), w = (o + k) * WORT, q = k * 3; let l = hypot(N[q], N[q + 1], N[q + 2]); if (!l) { l = 1; N[q + 1] = 1; } f[w] = P[q]; f[w + 1] = P[q + 1]; f[w + 2] = P[q + 2]; f[w + 3] = N[q] / l; f[w + 4] = N[q + 1] / l; f[w + 5] = N[q + 2] / l; f[w + 6] = e.u; f[w + 7] = e.v; f[w + 8] = m[0]; f[w + 9] = m[1]; f[w + 10] = m[2]; f[w + 11] = e.q;
      const B = w * 4 + 48, c = e.c, u = e.cu || c, d = e.ca || c; y[B] = by(c[0]); y[B + 1] = by(c[1]); y[B + 2] = by(c[2]); y[B + 3] = by(glanz); y[B + 4] = by(u[0]); y[B + 5] = by(u[1]); y[B + 6] = by(u[2]); y[B + 7] = by(durch); y[B + 8] = by(d[0]); y[B + 9] = by(d[1]); y[B + 10] = by(d[2]); y[B + 11] = by(flaum); y[B + 12] = 255; y[B + 13] = by(e.fl ?? flatter); y[B + 14] = by(ton); y[B + 15] = 0; }
    this.n += a * b; return o;
  }

  /* ---------- Stiel ----------
     B: Bahn · r: Halbmesser, Zahl, [unten, oben] oder u → r · farbe: Farbe, Verlauf oder u → Farbe
     ecken (4 = kantig), rillen: Anzahl, haare: { n je cm, l, farbe, ab: Winkel zur Oberfläche }, seiten, glieder, von, bis, stumpf: Ende schließen */
  stiel(B, { r = .1, farbe = "#7d9a5c", ecken = 0, rillen = 0, haare = null, seiten = 8, glieder, von = 0, bis = 1, glanz = .25, flaum = 0, stumpf = false, durch = .15, rau = 0 } = {}) {
    if (Array.isArray(B)) B = bahn(B); const R = typeof r === "function" ? r : Array.isArray(r) ? u => mi(r[0], r[1], u) : () => r, C = typeof farbe === "function" ? farbe : u => verlauf(farbe, u), n = this.t(glieder ?? klemm(B.l / 1.2, 6, 22), 3), s = this.t(seiten, 4) + 1, e = stumpf ? 1 : 0, ton = this.z();
    const O = []; for (let i = 0; i <= n + e; i++) { const u = mi(von, bis, min(1, i / n)); O.push({ u, o: B.bei(u), r: i > n ? 0 : R(u), c: C(u) }); }
    this.netz(n + 1 + e, s, (i, j) => { const { o, r } = O[i], a = j / (s - 1) * TAU; let q = r; if (ecken) q *= 1 + .16 * cos(a * ecken); const c = cos(a) * q, d = sin(a) * q, x = S(o); return [o.p[0] + o.N[0] * c + x[0] * d, o.p[1] + o.N[1] * c + x[1] * d, o.p[2] + o.N[2] * c + x[2] * d]; }, (i, j) => ({ u: j / (s - 1), v: O[i].u * B.l, q: O[i].r, c: O[i].c }), [rau ? ADER.rau : rillen ? ADER.rillen : ADER.stiel, rillen || 1, rau || .5], { zu: true, glanz, durch, flaum, ton });
    if (haare && this.fein > .55) this.haare(haare, B.l * (bis - von), () => { const u = mi(von, bis, this.z()), o = B.bei(u), a = this.z() * TAU; return abgang({ ...o }, a, haare.ab ?? 1.4, R(u) * .95); }); return B;
  }
  /* feine Härchen an zufälligen Stellen; wo() → Ort, dessen T aus der Fläche zeigt */
  haare({ n = 12, l = .15, farbe = "#dfe6cf", r = .006, krumm = .3 }, mal, wo) { const Z = min(6000, round(n * mal * min(1, this.fein))); for (let k = 0; k < Z; k++) { const o = wo(), L = l * this.zz(.6, 1.2), w = (this.z() - .5) * krumm * 2, c = F(farbe); const p1 = v.p(v.p(o.p, o.T, L * .5), o.N, L * w * .25), p2 = v.p(v.p(o.p, o.T, L), o.N, L * w), P = [o.p, p1, p2], x = S(o); this.netz(3, 4, (i, j) => { const a = j / 3 * TAU, q = r * (1 - i * .42); return v.p(v.p(P[i], o.N, cos(a) * q), x, sin(a) * q); }, i => ({ u: 0, v: 0, q: r * (1 - i * .42), c }), [ADER.nein, 1, 0], { zu: true, glanz: .3, durch: .9, ton: .5 }); } }

  /* ---------- Blatt oder Blütenblatt ----------
     r: Ort des Ansatzes, T zeigt zur Spitze, N ist die Oberseite
     l Länge, b Breite, form (Name aus FORM oder u → 0..1), umriss: [[x, y], …] eigene halbe Randlinie vom Ansatz zur Spitze (x entlang 0..1, y quer 0..1), auch mit Lappen nach hinten
     zahn { n, tief, art: "saege" | "kerbe" | "doppelt" } · bogen: so weit neigt es sich insgesamt von der Oberseite weg (Bogenmaß, negativ nach oben), bogenab: 1 gleichmäßig, größer = erst zur Spitze hin
     falte: Hälften hochgeklappt · mulde: Rand hoch (negativ: Rand runter) · welle [Stärke, Anzahl] am Rand · dreh: verdreht · seit: zur Seite gebogen · knitter: Knitterfalten (Mohn)
     farbe: Farbe, Verlauf vom Ansatz zur Spitze oder (x, y) → Farbe mit y von -1 bis 1 · unten, aderfarbe, rand: Farbe am Rand, randbreite
     ader "fieder" | "laengs" | "hand" | "strich" | "schach" | "tupfen" | "nein", adern: Anzahl, stark 0..1 · glanz, durch (Durchlicht), flaum · stiel: { l, r, farbe } Blattstiel davor */
  blatt(r, o) {
    let { l = 5, b = 2, form = "ei", umriss, zahn, bogen = .3, bogenab = 1.4, falte = 0, mulde = 0, welle, dreh: dr = 0, seit = 0, knitter = 0, farbe = "#5f8f45", unten, aderfarbe, rand, randbreite = .15, ader = "fieder", adern = 7, stark = .5, glanz = .25, durch = .55, flaum = 0, nu = 10, nv = 3, streu = .5, stiel, haare } = o;
    if (l < 1e-3) return r; if (stiel) { const B = stengel(r.p, r.T, stiel.l, { bieg: stiel.bieg ?? .2, zu: v.m(r.N, -1) }); this.stiel(B, { r: stiel.r ?? .06, farbe: stiel.farbe ?? farbe, seiten: 6, glieder: 6, haare: stiel.haare }); const e = B.bei(1); r = { p: e.p, T: e.T, N: v.e(v.p(r.N, e.T, -v.k(r.N, e.T))) }; }
    const W = typeof form === "function" ? form : FORM[form], ph = this.z() * TAU, ph2 = this.z() * TAU, ton = klemm(.5 + (this.z() - .5) * streu * 2);
    /* Randlinie */
    let E; if (umriss) E = umriss; else if (zahn) { E = []; const n = zahn.n, tf = zahn.tief ?? .2, zack = zahn.art === "kerbe" ? [[0, -.9], [.18, -.25], [.5, 0], [.82, -.25]] : zahn.art === "doppelt" ? [[0, -1], [.3, -.35], [.42, -.55], [.86, 0]] : [[0, -1], [.45, -.45], [.88, 0]], ab = zahn.ab ?? .06; E.push([0, W(0)]); if (ab > .02) E.push([ab * .5, W(ab * .5)]); for (let k = 0; k < n; k++) for (const [a, d] of zack) { const x = ab + (1 - ab) * (k + a) / n; E.push([min(.995, x), max(0, W(min(1, x)) * (1 + d * tf))]); } E.push([1, 0]); } else { const n = this.t(nu, 3); E = []; for (let i = 0; i <= n; i++) { const u = i / n, x = u < .5 ? u * 1.24 : .62 + .38 * sin((u - .5) * PI); E.push([x, W(x) || 0]); } }
    /* Mittelrippe als Bahn: neigt sich um bogen, schwenkt um seit */
    const K = 20, C = [{ ...r }]; { let q = { ...r }; for (let i = 1; i <= K; i++) { const u = i / K, w0 = pow((i - 1) / K, bogenab), w1 = pow(u, bogenab), s = S(q); let T = dreh(q.T, s, -bogen * (w1 - w0)), N = dreh(q.N, s, -bogen * (w1 - w0)); if (seit) T = dreh(T, N, seit / K); if (dr) N = dreh(N, T, dr / K); q = { p: v.p(q.p, T, l / K), T, N }; C.push(q); } }
    const bei = x => { const y = klemm(x) * K, i = min(K - 1, floor(y)), t = y - i, a = C[i], c = C[i + 1]; let p = v.mi(a.p, c.p, t); if (x < 0) p = v.p(p, r.T, x * l); if (x > 1) p = v.p(p, C[K].T, (x - 1) * l); return { p, T: v.mi(a.T, c.T, t), N: v.mi(a.N, c.N, t) }; };
    const n = E.length, h = this.t(nv, 1), m = h * 2 + 1, cf = cos(falte), sf = sin(falte), hb = b / 2, FA = typeof farbe === "function" ? farbe : x => verlauf(farbe, x), UN = unten ? typeof unten === "function" ? unten : x => verlauf(unten, x) : null, A = F(aderfarbe || hell(FA(.5, 0), .35)), Q = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const y = (j - h) / h, a = abs(y), mx = i / (n - 1), x = umriss || zahn ? mi(mx, E[i][0], pow(a, .8)) : E[i][0]; Q.push([x, y * E[i][1], y]); }
    this.netz(n, m, (i, j) => { const [x, y] = Q[i * m + j], o = bei(x), a = abs(y), q = y * hb; let hoch = a * hb * sf + mulde * y * y * hb; if (welle) hoch += welle[0] * hb * pow(a, 1.6) * sin(TAU * welle[1] * x + ph + (y < 0 ? 1.9 : 0)); if (knitter) hoch += knitter * hb * (sin(y * 9 + ph + x * 2) * .35 + sin(y * 21 + ph2 - x * 3) * .16 + sin(x * 11 + y * 6 + ph2) * .22) * weich(.05, .6, x); const s = S(o); return [o.p[0] + s[0] * q * cf + o.N[0] * hoch, o.p[1] + s[1] * q * cf + o.N[1] * hoch, o.p[2] + s[2] * q * cf + o.N[2] * hoch]; },
      (i, j) => { const [x, y, q] = Q[i * m + j]; let c = FA(x, q); if (rand) c = misch(c, rand, weich(1 - randbreite * 2, 1, abs(q))); return { u: x, v: y * hb / l, q, c: F(c), cu: UN ? F(UN(x, q)) : null, ca: A }; }, [ADER[ader] ?? 0, adern, stark], { glanz, durch, flaum, ton, flatter: o.flatter ?? .25 });
    if (haare && this.fein > .55) this.haare(haare, l * b * .5, () => { const x = this.zz(.05, .95), y = this.zz(-1, 1) * W(x) * .95, o = bei(x), q = v.p(v.p(o.p, S(o), y * hb * cf), o.N, abs(y) * hb * sf + mulde * y * y * hb); return ort(q, haare.unten ? v.m(o.N, -1) : v.p(o.N, o.T, .4), o.T); });
    const e = C[K]; return { p: e.p, T: v.e(e.T), N: v.e(e.N), bei: x => { const o = bei(x); return { p: o.p, T: v.e(o.T), N: v.e(o.N) }; } };
  }
  /* Rundes, herz- oder nierenförmiges oder gelapptes Blatt mit Adern vom Stielansatz. r.p ist der Stielansatz, T zeigt zur Spitze, N ist die Oberseite
     radius, umriss: w → Abstand 0..1 (w = 0 Spitze, ±π Stielseite) · schuessel: Rand hoch (negativ: hängt) · welle [Stärke, Anzahl] · sonst wie blatt */
  scheibe(r, { radius = 2, umriss = () => 1, schuessel = .15, bogen = .2, welle, falte = 0, farbe = "#5f8f45", unten, aderfarbe, rand, ader = "hand", adern = 7, stark = .5, glanz = .3, durch = .55, flaum = 0, nw = 36, nr = 5, streu = .5, stiel, flatter = .25 } = {}) {
    if (stiel) { const e = this.stiel(stiel.bahn, { r: stiel.r ?? .06, farbe: stiel.farbe ?? farbe, seiten: 6, haare: stiel.haare }).bei(1); r = { ...r, p: e.p }; }
    const a = this.t(nr, 2) + 1, b = this.t(nw, 12) + 1, s = S(r), ph = this.z() * TAU, FA = typeof farbe === "function" ? farbe : x => verlauf(farbe, x), UN = unten && F(unten), A = F(aderfarbe || hell(FA(.5, 0), .4)), ton = klemm(.5 + (this.z() - .5) * streu * 2);
    this.netz(a, b, (i, j) => { const q = i / (a - 1), w = (j / (b - 1) * 2 - 1) * PI, R = umriss(w) * radius * q, x = cos(w) * R, y = sin(w) * R; let h = schuessel * R * R / radius - bogen * max(0, x) * max(0, x) / radius + abs(y) * falte; if (welle) h += welle[0] * radius * q * q * sin(w * welle[1] + ph); return v.p(v.p(v.p(r.p, r.T, x), s, y), r.N, h); },
      (i, j) => { const q = i / (a - 1), w = (j / (b - 1) * 2 - 1) * PI; let c = FA(q, w); if (rand) c = misch(c, rand, weich(.8, 1, q)); return { u: cos(w) * q, v: sin(w) * q, q, c: F(c), cu: UN, ca: A }; }, [ADER[ader] ?? 0, adern, stark], { zu: false, glanz, durch, flaum, ton, flatter }); return r;
  }
  /* Kranz aus n Blättern um die Achse r.T: winkel zur Achse (0 geschlossen, π/2 flach offen), ab = Abstand von der Mitte, hoch = entlang der Achse, wirr = Unordnung, je(i) → Abweichungen */
  kranz(r, o) { const { n = 5, winkel = 1.3, ab = 0, hoch = 0, wirr = 0, versatz = 0, je, von = 0, bis = n } = o, m = schiebe(r, hoch); for (let i = von; i < bis; i++) { const d = je?.(i) || {}, w = (d.winkel ?? winkel) + (this.z() - .5) * wirr, a = TAU * i / n + versatz + (this.z() - .5) * wirr * 1.2 * TAU / n + (d.seitlich || 0); let q = abgang(m, a, w, d.ab ?? ab); if (d.rolle) q = rolle(q, d.rolle); this.blatt(q, { ...o, ...d, l: (d.l ?? o.l) * (1 + (this.z() - .5) * wirr * .5) }); } }

  /* ---------- Drehkörper: Glocken, Knospen, Früchte, Pilze ----------
     profil: [[Weg entlang T, Halbmesser], …] von unten nach oben, weich verbunden · form(u, a) → [Faktor Halbmesser, Zuschlag Weg] für Zipfel und Kanten
     farbe: (u, a) → Farbe, Verlauf oder Farbe · innen: Farbe der Innenseite */
  koerper(r, { profil, form, farbe = "#88a860", innen, seiten = 16, glieder, glanz = .3, durch = .3, flaum = 0, ader = "nein", adern = 6, stark = .4, aderfarbe, eckig = false, flatter }) {
    const n = profil.length - 1, a = (eckig ? n : this.t(glieder ?? n * 4, n)) + 1, b = this.t(seiten, 6) + 1, s = S(r), an = u => { const x = u * n, i = min(n - 1, floor(x)), t = x - i, p = profil[max(0, i - 1)], q = profil[i], c = profil[i + 1], d = profil[min(n, i + 2)]; return [0, 1].map(k => eckig ? mi(q[k], c[k], t) : .5 * (2 * q[k] + (c[k] - p[k]) * t + (2 * p[k] - 5 * q[k] + 4 * c[k] - d[k]) * t * t + (3 * q[k] - p[k] - 3 * c[k] + d[k]) * t * t * t)); }, FA = typeof farbe === "function" ? farbe : u => verlauf(farbe, u), IN = innen ? typeof innen === "function" ? innen : u => verlauf(innen, u) : null, A = F(aderfarbe || dunkel(FA(.5, 0), .3));
    this.netz(a, b, (i, j) => { const u = i / (a - 1), w = j / (b - 1) * TAU, [x, q0] = an(u), [k, dx] = form ? form(u, w) : [1, 0], q = max(0, q0) * k; return v.p(v.p(v.p(r.p, r.T, x + dx), r.N, cos(w) * q), s, sin(w) * q); }, (i, j) => { const u = i / (a - 1), w = j / (b - 1) * TAU; return { u, v: (w / TAU - .5) * .8, q: 0, c: F(FA(u, w)), cu: IN ? F(IN(u, w)) : null, ca: A }; }, [ADER[ader] ?? 0, adern, stark], { zu: true, glanz, durch, flaum, ton: this.z(), flatter }); return schiebe(r, profil[n][0]);
  }
  kugel(r, R, o = {}) { const q = o.hoch ?? 1, n = o.glieder ?? 6, P = []; for (let i = 0; i <= n; i++) { const w = i / n * PI; P.push([(o.mittig === false ? 0 : -R * q) + R * q * (1 - cos(w)), R * sin(w)]); } return this.koerper(r, { seiten: 10, glieder: n, ...o, profil: P, eckig: true }); }
  /* Staubfäden: n Fäden um die Achse, l Länge, spreiz größter Winkel, kopf { l, r, farbe } Staubbeutel */
  faeden(r, { n = 12, l = 1, d = .02, spreiz = .6, von = 0, ab = 0, bogen = .2, farbe = "#e8e4b0", kopf, wirr = .15 }) { for (let i = 0; i < n; i++) { const w = mi(von, spreiz, sqrt((i + .5) / n)) + (this.z() - .5) * wirr, q = abgang(r, i * GOLD, w, ab), L = l * this.zz(.85, 1.1), P = stengel(q.p, q.T, L, { bieg: bogen, zu: v.m(q.N, -1) }); this.stiel(P, { r: d, farbe, seiten: 4, glieder: 4, durch: .6 }); if (kopf) { const e = P.bei(1); this.kugel(ort(e.p, v.p(e.N, e.T, .5), e.T), kopf.r, { hoch: (kopf.l || kopf.r * 2) / kopf.r / 2, farbe: kopf.farbe, seiten: 5, glieder: 3, glanz: .1 }); } } }
  /* Körbchen: gewölbte Mitte aus vielen kleinen Röhrenblüten. farbe: Verlauf von innen nach außen, offen: Anteil (von außen) mit offenen Blüten */
  polster(r, { radius = .5, hoch = .35, n = 90, farbe = ["#c9a21c", "#f2c21e"], grund, offen = 1, groesse = 1, hoehe = 1, spitz = .5 }) {
    const g = F(grund || dunkel(verlauf(farbe, .5), .35)); this.koerper(r, { profil: [[-radius * .15, radius * .98], [radius * hoch * .55, radius * .8], [radius * hoch * .92, radius * .45], [radius * hoch, 0]], farbe: g, seiten: 14, glieder: 5, glanz: .05 });
    n = round(n * min(1, .35 + .65 * this.fein)); const d = radius * 1.75 / sqrt(n) * groesse; for (let i = n - 1; i >= 0; i--) { const q = sqrt((i + .5) / n), a = i * GOLD, w = q * .95 * atan2(hoch * 2, 1) * 1.1, o = abgang(schiebe(r, radius * hoch * (1 - q * q)), a, w, radius * q * .97), c = verlauf(farbe, q), auf_ = q > 1 - offen, H = d * (auf_ ? 1.15 : .75) * hoehe, R = d * .5; this.koerper(o, { profil: auf_ ? [[-d * .2, R * .6], [H * .6, R * .8], [H, R * 1.05], [H * .8, R * .25]] : [[-d * .2, R * .8], [H * .6, R * .85], [H, R * (1 - spitz)], [H * 1.05, 0]], farbe: [dunkel(c, .25), c, hell(c, .12)], seiten: 6, glieder: 3, eckig: true, glanz: .1, durch: .3 }); }
  }

  /* ---------- Vorlagen: ein Teil einmal bauen und oft setzen ---------- */
  vorlage(mach) { const t = new Bau(this.z() * 1e9 | 0, this.fein); t.flatter = this.flatter; mach(t, { p: [0, 0, 0], T: [0, 1, 0], N: [0, 0, 1] }); return t; }
  setze(t, r, g = 1, farbton = null) { this.platz(t.n, t.ni); const o = this.n, f = this.f, s = S(r), E = S({ T: [0, 1, 0], N: [0, 0, 1] }), M = (x, y, z) => { const e = x * E[0]; return [r.T[0] * y + r.N[0] * z + s[0] * e, r.T[1] * y + r.N[1] * z + s[1] * e, r.T[2] * y + r.N[2] * z + s[2] * e]; }, dt = (this.z() - .5) * 60, ft = farbton && F(farbton);
    f.set(t.f.subarray(0, t.n * WORT), o * WORT); for (let i = 0; i < t.n; i++) { const w = (o + i) * WORT, p = M(f[w], f[w + 1], f[w + 2]), n = M(f[w + 3], f[w + 4], f[w + 5]); for (let k = 0; k < 3; k++) { f[w + k] = r.p[k] + p[k] * g; f[w + 3 + k] = n[k]; } if (f[w + 8] >= 9) f[w + 11] *= g; const B = w * 4 + 48; this.b[B + 14] = klemm(this.b[B + 14] + dt, 0, 255); if (ft) for (const e of [0, 4]) for (let k = 0; k < 3; k++) this.b[B + e + k] *= ft[k]; }
    for (let i = 0; i < t.ni; i++) this.i[this.ni++] = o + t.i[i]; this.n += t.n; }

  /* Verschattung: wie viel Himmel sieht jeder Punkt? Grobes Raumgitter, das Licht aus zehn Richtungen dämpft */
  fertig() {
    const f = this.f, n = this.n; let g = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { const x = f[i * WORT + k]; if (x < g[k]) g[k] = x; if (x > g[k + 3]) g[k + 3] = x; } this.grenzen = g;
    const c = max(g[3] - g[0], g[4] - g[1], g[5] - g[2]) / (this.fein > .55 ? 72 : 36) + 1e-4, D = [0, 1, 2].map(k => floor((g[k + 3] - g[k]) / c) + 1), G = new Float32Array(D[0] * D[1] * D[2]), I = this.i, an = (x, y, z) => { const a = floor((x - g[0]) / c), b = floor((y - g[1]) / c), e = floor((z - g[2]) / c); return a < 0 || b < 0 || e < 0 || a >= D[0] || b >= D[1] || e >= D[2] ? -1 : (e * D[1] + b) * D[0] + a; };
    for (let t = 0; t < this.ni; t += 3) { const a = I[t] * WORT, b = I[t + 1] * WORT, d = I[t + 2] * WORT, ux = f[b] - f[a], uy = f[b + 1] - f[a + 1], uz = f[b + 2] - f[a + 2], wx = f[d] - f[a], wy = f[d + 1] - f[a + 1], wz = f[d + 2] - f[a + 2], fl = hypot(uy * wz - uz * wy, uz * wx - ux * wz, ux * wy - uy * wx) / 2, m = max(1, min(40, Math.ceil(fl / c / c * 3))); for (let k = 0; k < m; k++) { let p = m === 1 ? .33 : (k * .7549 + .13) % 1, q = m === 1 ? .33 : (k * .5698 + .37) % 1; if (p + q > 1) { p = 1 - p; q = 1 - q; } const e = an(f[a] + ux * p + wx * q, f[a + 1] + uy * p + wy * q, f[a + 2] + uz * p + wz * q); if (e >= 0) G[e] += fl / m / c / c; } }
    const R = []; for (let i = 0; i < 10; i++) { const y = .12 + .85 * (i + .5) / 10, a = i * GOLD, q = sqrt(1 - y * y); R.push([cos(a) * q * c, y * c, sin(a) * q * c]); } const tief = this.fein > .55 ? 9 : 5, H = g[4] - max(0, g[1]);
    for (let i = 0; i < n; i++) { const w = i * WORT, s = f[w + 4] < -.3 ? -1 : 1; let A = 0; for (const r of R) { let x = f[w] + f[w + 3] * c * .8 * s + r[0], y = f[w + 1] + f[w + 4] * c * .8 * s + r[1], z = f[w + 2] + f[w + 5] * c * .8 * s + r[2], d = 0; for (let k = 0; k < tief; k++) { const e = an(x, y, z); if (e >= 0) d += G[e]; x += r[0] * 1.35; y += r[1] * 1.35; z += r[2] * 1.35; } A += Math.exp(-d * .42); } A /= 10; A *= .72 + .28 * weich(-.02 * H, .10 * H, f[w + 1]); this.b[w * 4 + 60] = klemm(A) * 255; }
    return this;
  }
}

/* ---------- Arten ---------- */
const ARTEN = {}, art = (id, a) => { ARTEN[id] = a; };
/* q: g Wuchs, b Blüte offen, auf offen zur Tageszeit, v verblüht, s Fruchtstand, sorte, monat, saat, leer (Pusteblume), klein (für die Startseite: 1, sonst 0) */
function baue(id, q = {}, fein = 1) { const P = new Bau(q.saat ?? 7, fein); q = { g: 1, b: 1, auf: 1, v: 0, s: 0, sorte: 0, monat: 6, leer: 0, klein: 0, ...q }; ARTEN[id].bau(P, q); return P.fertig(); }

/* ---------- Schattierer ---------- */
const V_KOPF = `#version 300 es
precision highp float;layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec2 aU;layout(location=3)in vec4 aM;layout(location=4)in vec4 aC;layout(location=5)in vec4 aB;layout(location=6)in vec4 aA;layout(location=7)in vec4 aK;
uniform mat4 uV,uL;uniform float uMin,uZeit,uWind,uHoch;
vec3 wehen(vec3 p){float h=clamp(p.y/uHoch,0.,1.3),k=pow(h,1.6)*uHoch;float a=sin(uZeit*1.25+p.x*.02)+.45*sin(uZeit*2.7+1.),b=sin(uZeit*.9+2.);p.x+=uWind*k*.035*(a+.6);p.z+=uWind*k*.018*b;float f=aK.y*uWind*uHoch*.006;p+=aN*f*sin(uZeit*5.3+p.x*3.1/uHoch*20.+p.y*2.3/uHoch*20.);return p;}
vec3 dick(vec3 p){return aM.x>8.5?p+aN*max(0.,uMin-aM.w):p;}`;
const V_BLATT = V_KOPF + `
out vec3 vP,vN,vC,vB,vA,vS;out vec2 vU;out vec4 vK;flat out vec4 vF;out float vQ;flat out vec3 vM;
void main(){vec3 p=dick(wehen(aP));vP=p;vN=aN;vC=aC.rgb;vB=aB.rgb;vA=aA.rgb;vU=aU;vK=aK;vF=vec4(aC.a,aB.a,aA.a,0.);vM=aM.xyz;vQ=aM.w;vec4 s=uL*vec4(p,1.);vS=s.xyz*.5+.5;gl_Position=uV*vec4(p,1.);}`;
const V_TIEF = V_KOPF + `void main(){gl_Position=uL*vec4(dick(wehen(aP)),1.);}`;
const F_TIEF = `#version 300 es
precision mediump float;void main(){}`;
const F_BLATT = `#version 300 es
precision highp float;in vec3 vP,vN,vC,vB,vA,vS;in vec2 vU;in vec4 vK;flat in vec4 vF;in float vQ;flat in vec3 vM;out vec4 o;
uniform vec3 uAuge,uSonne,uSF,uHimmel,uBoden;uniform highp sampler2DShadow uSch;uniform float uHell,uTexel,uEinfach;
vec3 lin(vec3 c){return c*c*(c*.305306+.682171)+c*.0125229;}
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
/* Linie bei x = 0: Breite w in eigenen Maßen, nie dünner als ein Bildpunkt, wird statt dessen blasser */
/* f ist die Ableitung vor dem Betrag: Auf der Linie selbst wäre sie sonst null, und die Ader zerfiele in Punkte */
float linie(float x,float w,float f){f+=1e-6;float b=max(w,f*.75);return smoothstep(b+f*.5,b-f*.5,abs(x))*min(1.,w/b);}
float strich(float x,float w){return linie(x,w,fwidth(x));}
float reihe(float s,float w){float f=fwidth(s);if(f>.6)return 0.;return linie(fract(s)-.5,w,f)*smoothstep(.6,.3,f);}
float schat(vec3 s,vec3 N){float b=.0011+.0022*(1.-abs(dot(N,uSonne)));s.z-=b;float a=hs(gl_FragCoord.xy*.37)*6.283;mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a));float r=0.;for(int i=0;i<8;i++){float f=float(i),k=sqrt((f+.5)/8.);r+=texture(uSch,vec3(s.xy+m*vec2(cos(f*2.4),sin(f*2.4))*k*uTexel*3.2,s.z));}return r/8.;}
vec3 beule(vec3 P,vec3 N,float h){vec3 x=dFdx(P),y=dFdy(P),a=cross(y,N),b=cross(N,x);float d=dot(x,a);vec3 g=sign(d)*(dFdx(h)*a+dFdy(h)*b);return normalize(abs(d)*N-g);}
void main(){
  vec3 N=normalize(vN),V=normalize(uAuge-vP);bool vorn=gl_FrontFacing;if(!vorn)N=-N;int k=int(vM.x+.5);float st=vM.z,n=vM.y;vec3 c=vorn?vC:vB;float h=0.,ad=0.,gl=vF.x;
  float dz=length(fwidth(vP));/* cm je Bildpunkt: feine Maserung nur, wo man sie sieht */
  if(k==1){float y=abs(vU.y),mr=strich(vU.y,.010*(1.15-vU.x)),s=(vU.x-y*.85)*n+(vU.y>0.?.23:0.);float a=reihe(s,.055)*smoothstep(0.,.03,y);float f=abs(fract(s)-.5);ad=max(mr,a*.62);/* Höhe nur aus der breiten Wölbung: Die Ader selbst ist oft nur einen Bildpunkt breit und flimmerte als Punktreihe */h=.62*smoothstep(0.,.42,f)*smoothstep(.0,.06,y);float ne=reihe((vU.x+y*1.6)*n*4.3+.8*n2(vU*n*7.),.10);ad=max(ad,ne*.16);}
  else if(k==2){float s=vQ*n*.5;float a=reihe(s,.09);ad=a*.55;h=.35*cos(s*6.283);ad=max(ad,strich(vQ,.05)*.6);}
  else if(k==3){float r=length(vU),w=atan(vU.y,vU.x),s=w/6.2832*n+.5;float f=abs(fract(s)-.5)*r*6.2832/n;ad=linie(f,.012*(1.2-r),min(fwidth(s),.2)*r*6.2832/n)*smoothstep(1.,.75,r);/* Seitenadern gabeln sich */float s2=r*5.+f*3.2;ad=max(ad,reihe(s2,.05)*.45*smoothstep(.15,.4,r));h=.6*smoothstep(0.,.2,f);}
  else if(k==5){float s=vQ*n*.5+.35*(n2(vU*vec2(5.,30.))-.5);ad=reihe(s,.10)*smoothstep(1.,.55,vU.x);h=.25*cos(s*6.283);}
  else if(k==6){vec2 q=vec2(vU.x*n,vQ*n*.42);vec2 z=abs(fract(q)-.5);float e=fwidth(q.x)+.02;float a=step(.5,fract(q.x*.5)),b=step(.5,fract(q.y*.5));float m=abs(a-b);ad=mix(.5,m,smoothstep(.9,.4,fwidth(q.x)));}
  else if(k==7){vec2 q=vec2(vU.x,vU.y)*n;vec2 i=floor(q);float d=9.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++){vec2 j=i+vec2(a,b);if(hs(j+7.)<.75)d=min(d,length(q-j-.2-.6*vec2(hs(j),hs(j+3.)))/(.16+.22*hs(j+5.)));}ad=smoothstep(1.1,.8,d);}
  else if(k==10){float s=vU.x*n;h=.6*cos(s*6.283);ad=.35*smoothstep(-.2,-1.,cos(s*6.283));c*=1.-.18*ad;ad=0.;}
  else if(k==11){float a=n2(vec2(vU.x*22.,vU.y*3.))*.6+n2(vec2(vU.x*50.,vU.y*9.))*.4;h=a*st*1.4;c*=1.+(a-.55)*min(1.,st*1.6);}
  if(k>0&&k<9)c=mix(c,vA,ad*st*(vorn?1.:.8));
  /* Leben in der Farbe: Wolken und feines Korn */
  vec2 q=k<9?vU*vec2(9.,14.):vec2(vU.x*6.,vU.y*1.4);float wo=n2(q+vK.z*31.),ko=n2(q*7.+vK.z*17.);{float sw=1.-.75*smoothstep(.55,.95,min(c.r,min(c.g,c.b)));c*=1.+((wo-.5)*.17+(ko-.5)*.09*smoothstep(.08,.02,dz))*sw;}c*=.90+.20*vK.z;
  c=lin(clamp(c,0.,1.));
  if(k>0&&uEinfach<.5){float hoehe=(k==1||k==3?.045:k==2?.02:k==10?.012:k==11?.03:.02);N=beule(vP,N,h*st*hoehe*smoothstep(.10,.02,dz));}
  float nl=dot(N,uSonne),s=schat(vS,N),ao=vK.x;ao=ao*(1.05-.05*ao);
  float du=vF.y,di=max(0.,nl)*(1.-.25*du)+.12*du*max(0.,1.-abs(nl));
  /* Durchlicht: von hinten beschienen leuchtet das Blatt satter und wärmer */
  float mx=max(c.r,max(c.g,c.b));vec3 satt=mix(c,c*c/max(mx,.02),.55)*vec3(1.12,1.,.72);vec3 li=uSF*di*s*(.45+.55*ao);
  vec3 r=c*li;r+=satt*uSF*max(0.,-nl)*du*1.05*mix(s,1.,.12)*(.4+.6*ao);
  vec3 um=mix(uBoden,uHimmel,N.y*.5+.5);r+=c*um*ao;r+=satt*mix(uBoden,uHimmel,-N.y*.5+.5)*du*.42*ao;/* Licht prallt zwischen den Blättern hin und her: in den Tiefen farbig statt grau */r+=c*c*uHimmel*.55*(1.-ao)*ao;
  vec3 H=normalize(uSonne+V);float nv=max(0.,dot(N,V)),fr=pow(1.-nv,4.);float e=mix(9.,90.,gl*gl);r+=uSF*pow(max(0.,dot(N,H)),e)*gl*gl*.55*s*step(0.,nl)+uHimmel*fr*(.05+.30*gl)*ao;
  if(vF.z>.01){float fl=pow(1.-nv,2.2)*vF.z;r+=(uHimmel*.55+uSF*.34*s*(.35+.65*max(0.,nl*.5+.5)))*fl*ao*mix(vec3(1.),c*2.2+.25,.35);}
  r*=uHell;float l=dot(r,vec3(.3,.59,.11));/* Kameras zeigen Grün gedämpfter und wärmer, als die Rechnung es liefert */float gr=clamp((r.g-max(r.r,r.b))/max(r.g,1e-3)*1.6,0.,1.);r=mix(r,mix(vec3(l),r,.76)*vec3(1.13,.94,.80),gr);float m=max(r.r,max(r.g,r.b));r*=(1.-exp(-m*1.25))/max(m,1e-4);r=pow(clamp(r,0.,1.),vec3(1./2.2));r=mix(r,r*r*(3.-2.*r),.38);o=vec4(r,1.);
}`;

/* ---------- Zeichnen ---------- */
const M = { mal: (a, b) => { const r = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) r[i * 4 + j] = a[j] * b[i * 4] + a[4 + j] * b[i * 4 + 1] + a[8 + j] * b[i * 4 + 2] + a[12 + j] * b[i * 4 + 3]; return r; },
  blick: (o, z, u = [0, 1, 0]) => { const f = v.e(v.p(z, o, -1)), s = v.e(v.x(f, u)), w = v.x(s, f); return new Float32Array([s[0], w[0], -f[0], 0, s[1], w[1], -f[1], 0, s[2], w[2], -f[2], 0, -v.k(s, o), -v.k(w, o), v.k(f, o), 1]); },
  linse: (fov, a, n, f) => { const t = 1 / Math.tan(fov / 2); return new Float32Array([t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); }, flach: (r, n, f) => new Float32Array([1 / r, 0, 0, 0, 0, 1 / r, 0, 0, 0, 0, -2 / (f - n), 0, 0, 0, -(f + n) / (f - n), 1]) };
const PROGS = new WeakMap();
function programme(g) {
  if (PROGS.has(g)) return PROGS.get(g); const neu = (a, b) => { const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, a], [g.FRAGMENT_SHADER, b]]) { const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h); g.attachShader(p, h); p[t] = h; } g.linkProgram(p); p.u = {}; return p; };
  const P = { blatt: neu(V_BLATT, F_BLATT), tief: neu(V_TIEF, F_TIEF), geprueft: false }; PROGS.set(g, P); return P;
}
function pruefen(g, P) { if (P.geprueft) return; for (const p of [P.blatt, P.tief]) if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error("Pflanze3D: " + [g.getProgramInfoLog(p), g.getShaderInfoLog(p[g.VERTEX_SHADER]), g.getShaderInfoLog(p[g.FRAGMENT_SHADER])].join(" | ")); P.geprueft = true; }
const LICHT = { sonne: v.e([-.46, .74, .56]), sf: [1.62, 1.50, 1.28], himmel: [.40, .46, .55], boden: [.17, .18, .11], hell: 1 };
/* schatten: Kantenlänge der Schattenkarte */
function bild(g, bau, { schatten = 1536 } = {}) {
  const P = programme(g), va = g.createVertexArray(), vb = g.createBuffer(), ib = g.createBuffer(), n = bau.ni, G = bau.grenzen, mitte = [0, 1, 2].map(i => (G[i] + G[i + 3]) / 2), radius = hypot(G[3] - G[0], G[4] - G[1], G[5] - G[2]) / 2 * 1.04 + .01, hoch = max(.01, G[4]);
  g.bindVertexArray(va); g.bindBuffer(g.ARRAY_BUFFER, vb); g.bufferData(g.ARRAY_BUFFER, bau.f.subarray(0, bau.n * WORT), g.STATIC_DRAW); [[3, 0], [3, 12], [2, 24], [4, 32]].forEach(([k, o], i) => { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, k, g.FLOAT, false, 64, o); }); for (let i = 0; i < 4; i++) { g.enableVertexAttribArray(4 + i); g.vertexAttribPointer(4 + i, 4, g.UNSIGNED_BYTE, true, 64, 48 + i * 4); } g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, ib); g.bufferData(g.ELEMENT_ARRAY_BUFFER, bau.i.subarray(0, n), g.STATIC_DRAW); g.bindVertexArray(null);
  const t = g.createTexture(); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, t); g.texStorage2D(g.TEXTURE_2D, 1, g.DEPTH_COMPONENT24, schatten, schatten); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_COMPARE_MODE, g.COMPARE_REF_TO_TEXTURE); for (const f of [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER]) g.texParameteri(g.TEXTURE_2D, f, g.LINEAR); for (const f of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, f, g.CLAMP_TO_EDGE); const fs = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, fs); g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.TEXTURE_2D, t, 0); g.drawBuffers([g.NONE]); g.readBuffer(g.NONE); g.bindFramebuffer(g.FRAMEBUFFER, null);
  return {
    mitte, radius, hoch, dreiecke: n / 3,
    /* K: { V, auge, cmpx } aus kamera(). ziel: { fb, x, y, w, h, zeit, wind, licht: { sonne, sf, himmel, boden, hell } } */
    zeichne(K, { fb = null, x = 0, y = 0, w, h, zeit = 0, wind = 0, licht, einfach = 0 } = {}) {
      pruefen(g, P); const L = { ...LICHT, ...licht }, uL = M.mal(M.flach(radius, 0, radius * 4), M.blick(v.p(mitte, L.sonne, radius * 2), mitte, abs(L.sonne[1]) > .98 ? [1, 0, 0] : [0, 1, 0]));
      const nimm = p => { g.useProgram(p); return (n, a) => { const o = p.u[n] === undefined ? p.u[n] = g.getUniformLocation(p, n) : p.u[n]; if (o === null) return; typeof a === "number" ? g.uniform1f(o, a) : a.length === 16 ? g.uniformMatrix4fv(o, false, a) : g.uniform3fv(o, a); }; };
      const alle = u => { u("uL", uL); u("uZeit", zeit); u("uWind", wind); u("uHoch", hoch); u("uMin", K.cmpx * .5); }; g.disable(g.BLEND); g.disable(g.CULL_FACE); g.enable(g.DEPTH_TEST); g.depthMask(true); g.depthFunc(g.LEQUAL); g.bindVertexArray(va);
      g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, null); g.bindFramebuffer(g.FRAMEBUFFER, fs); g.viewport(0, 0, schatten, schatten); g.clear(g.DEPTH_BUFFER_BIT); alle(nimm(P.tief)); g.drawElements(g.TRIANGLES, n, g.UNSIGNED_INT, 0);
      g.bindFramebuffer(g.FRAMEBUFFER, fb); g.viewport(x, y, w, h); const u = nimm(P.blatt); alle(u); u("uV", K.V); u("uAuge", K.auge); u("uSonne", L.sonne); u("uSF", L.sf); u("uHimmel", L.himmel); u("uBoden", L.boden); u("uHell", L.hell); u("uTexel", 1 / schatten); u("uEinfach", einfach); g.bindTexture(g.TEXTURE_2D, t); g.uniform1i(P.blatt.u.uSch === undefined ? P.blatt.u.uSch = g.getUniformLocation(P.blatt, "uSch") : P.blatt.u.uSch, 0); g.drawElements(g.TRIANGLES, n, g.UNSIGNED_INT, 0); g.bindVertexArray(null);
    },
    weg() { g.deleteVertexArray(va); g.deleteBuffer(vb); g.deleteBuffer(ib); g.deleteTexture(t); g.deleteFramebuffer(fs); }
  };
}
/* Blick auf einen Punkt: weite = so viele cm passen in die Bildhöhe, px = Bildhöhe in Bildpunkten. seite = Breite durch Höhe */
function kamera(ziel, weite, px, gier = 0, neig = .1, seite = 1) { const a = weite / 2 / Math.tan(.13), auge = v.p(ziel, [sin(gier) * cos(neig), sin(neig), cos(gier) * cos(neig)], a); return { auge, cmpx: weite / px, V: M.mal(M.linse(.26, seite, a * .5, a * 2), M.blick(auge, ziel)) }; }
return { art, ARTEN, baue, bild, kamera, vorab: programme, LICHT, Bau, M, v, F, FORM, misch, hell, dunkel, verlauf, bahn, stengel, ort, S, rolle, kippe, schwenke, schiebe, abgang, dreh, weich, klemm, mi, GOLD, TAU, wuerfel };
})();

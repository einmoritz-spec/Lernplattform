/* Tiere unter Wasser in 3D, live gerechnet mit WebGL 2: Netz mit Knochen, Muster im Shader, ohne Bilddateien.
     Wasser3D.neu(gl, id)  → { art, laenge, zeichne(L), schatten(L), weg() }   Datenblätter: wasser3d-arten.js, Bewegung: wasser3d-leben.js
   Raum: Maul bzw. Stirn bei x = 0, Körper nach -x, oben +y, rechte Seite +z, Gesamtlänge = 1. t läuft von 0 (Maul) bis 1 (Ende der Schwanzflosse).
   neu(gl, id, saat, px) nimmt ein leichteres Netz und einen sparsamen Shader, wenn das Tier klein im Bild ist; lade(gl, [[id, px]]) bereitet alles im Hintergrund vor.
   L: { M Lage als 4x4, V Blick mal Linse, auge, haltung: {k Knochen, falt Flossenwinkel, zeit, atem}, licht, wasser } */
globalThis.Wasser3D = (() => {
"use strict";
const { sin, cos, PI, max, min, sqrt, hypot, floor, abs, pow, sign, exp, asin } = Math, mi = (a, b, t) => a + (b - a) * t, kl = (x, a = 0, b = 1) => min(b, max(a, x)), gl_ = (a, b, x) => { x = kl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const v = { p: (a, b) => a.map((x, i) => x + b[i]), m: (a, b) => a.map((x, i) => x - b[i]), s: (a, k) => a.map(x => x * k), k: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], d: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], l: a => hypot(...a), e: a => { const l = hypot(...a) || 1; return a.map(x => x / l); } };
/* Knochen als 3x4, zeilenweise */
const K = { eins: () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0], ort: (x, y, z) => [1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z],
  x: a => { const c = cos(a), s = sin(a); return [1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0]; }, y: a => { const c = cos(a), s = sin(a); return [c, 0, s, 0, 0, 1, 0, 0, -s, 0, c, 0]; }, z: a => { const c = cos(a), s = sin(a); return [c, -s, 0, 0, s, c, 0, 0, 0, 0, 1, 0]; }, gross: k => [k, 0, 0, 0, 0, k, 0, 0, 0, 0, k, 0],
  mal: (...L) => L.reduce((a, b) => { const o = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) o.push(a[i * 4] * b[j] + a[i * 4 + 1] * b[4 + j] + a[i * 4 + 2] * b[8 + j] + (j === 3 ? a[i * 4 + 3] : 0)); return o; }),
  punkt: (m, p) => [0, 1, 2].map(i => m[i * 4] * p[0] + m[i * 4 + 1] * p[1] + m[i * 4 + 2] * p[2] + m[i * 4 + 3]),
  /* Knochen von a nach b: seine x-Achse zeigt entlang, oben gibt die y-Achse vor */
  strecke: (a, b, oben = [0, 1, 0]) => { const x = v.e(v.m(b, a)), z = v.e(v.k(x, oben)), y = v.k(z, x); return [x[0], y[0], z[0], a[0], x[1], y[1], z[1], a[1], x[2], y[2], z[2], a[2]]; } };
const M4 = { mal: (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) o[j * 4 + i] = a[i] * b[j * 4] + a[4 + i] * b[j * 4 + 1] + a[8 + i] * b[j * 4 + 2] + a[12 + i] * b[j * 4 + 3]; return o; }, linse: (f, q, n, w) => { const t = 1 / Math.tan(f / 2); return new Float32Array([t / q, 0, 0, 0, 0, t, 0, 0, 0, 0, (w + n) / (n - w), -1, 0, 0, 2 * w * n / (n - w), 0]); }, flach: (b, h, n, w) => new Float32Array([1 / b, 0, 0, 0, 0, 1 / h, 0, 0, 0, 0, -2 / (w - n), 0, 0, 0, -(w + n) / (w - n), 1]),
  blick: (a, z, o = [0, 1, 0]) => { const f = v.e(v.m(z, a)), s = v.e(v.k(f, o)), u = v.k(s, f); return new Float32Array([s[0], u[0], -f[0], 0, s[1], u[1], -f[1], 0, s[2], u[2], -f[2], 0, -v.d(s, a), -v.d(u, a), v.d(f, a), 1]); }, aus: k => new Float32Array([k[0], k[4], k[8], 0, k[1], k[5], k[9], 0, k[2], k[6], k[10], 0, k[3], k[7], k[11], 1]) };
/* Weiche Linie durch Stützpunkte ohne Überschwingen (Fritsch und Carlson) */
function kurve(P, k) {
  const n = P.length, d = [], m = []; for (let i = 0; i < n - 1; i++) d.push((P[i + 1][k] - P[i][k]) / (P[i + 1][0] - P[i][0])); m[0] = d[0]; m[n - 1] = d[n - 2]; for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
  return t => { let i = 0; while (i < n - 2 && t > P[i + 1][0]) i++; const h = P[i + 1][0] - P[i][0], u = kl((t - P[i][0]) / h), u2 = u * u, u3 = u2 * u; return P[i][k] * (2 * u3 - 3 * u2 + 1) + m[i] * h * (u3 - 2 * u2 + u) + P[i + 1][k] * (3 * u2 - 2 * u3) + m[i + 1] * h * (u3 - u2); };
}
/* Weicher Zug durch Punkte beliebiger Dimension, u von 0 bis 1 */
function zug(P, u) { const n = P.length - 1, x = kl(u) * n, i = min(n - 1, floor(x)), f = x - i, g = j => P[kl(j, 0, n)]; return P[0].map((_, k) => { const a = g(i - 1)[k], b = g(i)[k], c = g(i + 1)[k], d = g(i + 2)[k]; return n < 2 ? mi(b, c, f) : .5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f * f * f); }); }
/* Eckpunkt: Ort 3, Normale 3, Muster 4 (a, b, Stoff, Strahl), Farbe 3, Knochen 3 (a, b, Anteil b), Flosse 4 (Weg vom Ansatz 3, Nummer) */
const B = 20; /* Feinheit des Netzes, siehe stufe() */ let FEIN = 1; const teil = (n, min_, gerade) => FEIN >= 1 ? n : gerade ? 2 * max(min_ / 2, Math.round(n * FEIN / 2)) : max(min_, Math.round(n * FEIN));
class Netz {
  constructor() { this.V = []; this.fest = []; this.zart = []; }
  get n() { return this.V.length / B; }
  punkt(p, n, m, f, k, e = [0, 0, 0, 0]) { this.V.push(...p, ...n, ...m, ...f, ...k, ...e); }
  gitter(N, U, fn, zart, wende) { const i0 = this.n; for (let i = 0; i <= N; i++) for (let j = 0; j <= U; j++) this.punkt(...fn(i / N, j / U, i, j)); const I = zart ? this.zart : this.fest; for (let i = 0; i < N; i++) for (let j = 0; j < U; j++) { const a = i0 + i * (U + 1) + j, b = a + U + 1; wende ? I.push(a, a + 1, b, a + 1, b + 1, b) : I.push(a, b, a + 1, a + 1, b, b + 1); } return i0; }
  /* Normalen eines Gitters aus seinen Nachbarn; rund: Naht in U-Richtung schließen */
  normalen(i0, N, U, rund, aussen) { const V = this.V, P = (i, j) => { const o = (i0 + i * (U + 1) + j) * B; return [V[o], V[o + 1], V[o + 2]]; }; for (let i = 0; i <= N; i++) for (let j = 0; j <= U; j++) { const a = P(max(0, i - 1), j), b = P(min(N, i + 1), j), c = P(i, j > 0 ? j - 1 : rund ? U - 1 : 0), d = P(i, j < U ? j + 1 : rund ? 1 : U), n = v.e(v.k(v.m(b, a), v.m(d, c))), p = P(i, j), o = (i0 + i * (U + 1) + j) * B, r = aussen ? sign(v.d(n, aussen(p, i / N, j / U))) || 1 : 1; V[o + 3] = n[0] * r; V[o + 4] = n[1] * r; V[o + 5] = n[2] * r; } }
  /* Körper um eine Achse: ringe [x, y, z, ry, rz, (Kante)], quer zur x-Richtung des Knochens. m(u, w) liefert Muster */
  rohr(R, { N = 16, U = 14, stoff, farbe, k, muster, kappe = 1, form }) { N = min(N, teil(N, 6)); U = min(U, teil(U, 6));
    const F = Array.isArray(farbe) ? () => farbe : farbe, KN = typeof k === "function" ? k : () => [k, k, 0], i0 = this.gitter(N, U, (u, w) => { const r = zug(R, u), a = w * 2 * PI, e = r[5] ?? 1, zu = kappe ? sqrt(max(0, 1 - pow(max(0, 1 - u * 14), 2))) * sqrt(max(0, 1 - pow(max(0, 1 - (1 - u) * 14), 2))) : 1; let s = sin(a), c = cos(a); s = sign(s) * pow(abs(s), e); c = sign(c) * pow(abs(c), e); let p = [r[0], r[1] + s * r[3] * zu, r[2] + c * r[4] * zu]; if (form) p = form(p, u, a); return [p, [0, 1, 0], [u, a, stoff, muster || 0], F(u, a), KN(u)]; });
    this.normalen(i0, N, U, true, (p, u) => { const r = zug(R, u); return [u < .04 ? r[0] - zug(R, .1)[0] : u > .96 ? r[0] - zug(R, .9)[0] : 0, p[1] - r[1], p[2] - r[2]]; }); return i0;
  }
  kugel(m, r, { N = 16, U = 20, stoff, farbe, k, achse = [0, 0, 1], muster = 0 }) { N = min(N, teil(N, 6)); U = min(U, teil(U, 8)); const z = v.e(achse), x = v.e(v.k(abs(z[1]) > .9 ? [1, 0, 0] : [0, 1, 0], z)), y = v.k(z, x), rr = Array.isArray(r) ? r : [r, r, r]; this.gitter(N, U, (u, w) => { const a = u * PI, b = w * 2 * PI, l = [sin(a) * cos(b), sin(a) * sin(b), cos(a)], h = (q) => [0, 1, 2].map(i => x[i] * q[0] + y[i] * q[1] + z[i] * q[2]); return [v.p(m, h(l.map((c, i) => c * rr[i]))), v.e(h(l.map((c, i) => c / rr[i]))), [l[0], l[1], stoff, muster], farbe, [k, k, 0]]; }); }
}
/* ---------- Fische ---------- */
const WIRBEL = 26, ruhe = i => i / (WIRBEL - 1), F_KIEFER = WIRBEL, F_PAAR = WIRBEL + 1;
/* t auf zwei Wirbel verteilen */
const wirbel = t => { const x = kl(t) * (WIRBEL - 1), i = min(WIRBEL - 2, floor(x)); return [i, i + 1, x - i]; };
function haut(A) {
  if (A.haut) return A.haut; const o = kurve(A.p, 1), u = kurve(A.p, 2), b = kurve(A.p, 3), ka = kurve(A.p.map(q => [q[0], q[4] ?? .92]), 1), mt = kurve(A.p.map(q => [q[0], q[5] ?? .54]), 1), t1 = A.p.at(-1)[0], [tn, yn] = A.nase, [ml, y0, y1, bieg = 0] = A.maul, maul = t => mi(y0, y1, kl(t / ml)) + bieg * sin(kl(t / ml) * PI);
  const kieme = s => A.kieme[0] - A.kieme[1] * pow(abs(s - A.kieme[2]), 2.2);
  return A.haut = { t1, maul, kieme, punkt(t, w) {
    const rund = t < tn ? sqrt(max(0, 1 - pow(1 - t / tn, 2))) : 1, O = yn + (o(max(t, 0)) - yn) * rund, Un = yn + (u(max(t, 0)) - yn) * rund, m = mi(Un, O, mt(t)), s = sin(w), c = cos(w), e = ka(t); let y = s >= 0 ? m + (O - m) * pow(s, .98) : m - (m - Un) * pow(-s, .98), z = sign(c) * pow(abs(c), e) * b(t) * rund, x = -t;
    /* Kiemendeckel hebt sich zum Rand hin ab, dahinter fällt die Haut zurück */ const tk = kieme(s), r = t - tk, h = A.kieme[3] ?? .005, d = r < 0 ? h * exp(r * 24) : h * exp(-r * 260), f = gl_(-1, -.7, s) * (1 - gl_(.55, .92, s)); z += sign(c) * d * f * abs(c);
    /* Maulspalte */ if (t < ml * 1.05) { const g = exp(-pow((y - maul(t)) / .0042, 2)) * (1 - gl_(ml * .8, ml * 1.05, t)); z *= 1 - .13 * g; x -= .0045 * g * (1 - t / ml); /* Oberkiefer steht als Wulst über der Spalte */ const g2 = exp(-pow((y - maul(t) - .010) / .007, 2)) * (1 - gl_(ml * .85, ml * 1.02, t)); z += sign(c) * .0022 * g2; }
    /* Augenwulst */ const a = A.auge, dx = t - a.t, dy = s - a.s; z += sign(c) * (a.wulst ?? .002) * exp(-(dx * dx) / (a.r * a.r * 2.4) - dy * dy / .16); if (a.hoch) y += a.hoch * exp(-(dx * dx) / (a.r * a.r * 3) - dy * dy / .05);
    return [x, y, z]; } };
}
function fisch(A, N) {
  const H = haut(A), NT = teil(A.ringe || 150, 36), U = teil(88, 24, true), ml = A.maul[0], t = u => H.t1 * mi(u, u * u, .62);
  /* Bogenlänge vom Rücken aus, damit Schuppen und Tupfen überall gleich groß sind */
  const bogen = []; for (let i = 0; i <= NT; i++) { const L = [0]; let p = H.punkt(t(i / NT), PI / 2); for (let j = 1; j <= U / 2; j++) { const q = H.punkt(t(i / NT), PI / 2 - j / U * 2 * PI); L.push(L[j - 1] + hypot(q[1] - p[1], q[2] - p[2])); p = q; } bogen.push(L); }
  const i0 = N.gitter(NT, U, (u, w, i, j) => { const T = t(u), a = PI / 2 + w * 2 * PI, p = H.punkt(T, a), s = sin(a), jj = min(j, U - j), unten = T < ml * 1.6 && p[1] < H.maul(min(T, ml)) ? (1 - gl_(ml * .7, ml * 1.6, T)) : 0, [k, k2, g] = wirbel(T);
    return [p, [0, 1, 0], [T, s, 0, bogen[i][jj]], [H.kieme(s), H.maul(min(T, ml)), max(.004, (H.punkt(T, PI / 2)[1] - H.punkt(T, -PI / 2)[1]) / 2)], unten > .02 ? [k, F_KIEFER, unten] : [k, k2, g]]; });
  N.normalen(i0, NT, U, true, (p, u) => { const T = t(u), m = H.punkt(T, 0)[1]; return [T < .01 ? 1 : 0, (p[1] - m), p[2]]; });
  /* Augen */ const a = A.auge; for (const s of [1, -1]) { const w = asin(a.s), P = (dt, dw) => { const q = H.punkt(a.t + dt, w + dw); return [q[0], q[1], q[2] * s]; }, p = P(0, 0), n = v.e(v.k(v.m(P(.004, 0), P(-.004, 0)), v.m(P(0, .05), P(0, -.05)))).map((q, i, L) => q * (sign(L[2]) * s || 1)), ri = v.e(v.p(n, a.richt ? [a.richt[0], a.richt[1], a.richt[2] * s] : [.10, .06, 0])), [k, k2, g] = wirbel(a.t); N.kugel(v.p(p, v.s(ri, -a.r * (a.tief ?? .52))), [a.r, a.r, a.r * .86], { N: 22, U: 28, stoff: 2, farbe: A.iris.map(q => q / 255), k, achse: ri, muster: s }); }
  A.flossen.forEach((F, nr) => { for (const s of F.paar ? [1, -1] : [0]) flosse(A, N, F, nr, s); });
}
/* Flosse: Ansatz und Rand als Linien [t, y], Strahlen dazwischen. paar: [Ansatz seitlich, Spreizung, Neigung] hat eigene Knochen */
function flosse(A, N, F, nr, s) {
  const st = F.strahlen || 0, n = min(kl(st * 3, 12, 66), teil(66, 12)), m = teil(F.fein || 14, 5), c0 = F.farbe[0], c1 = F.farbe[1], dick = F.fett ? .004 : 0;
  const punkt = (u, w) => { const a = zug(F.basis, u), b = zug(F.rand, u), l = F.bogen ? F.bogen * sin(w * PI) : 0, x = -mi(a[0], b[0], w), y = mi(a[1], b[1], w) + l; return { p: [x, y], a, l: hypot(b[0] - a[0], b[1] - a[1]) * w }; };
  for (const seite of dick ? [1, -1] : [1]) N.gitter(n, m, (u, w) => {
    const q = punkt(u, w), bt = kl(q.a[0]), f = [0, 1, 2].map(i => mi(c0[i], c1[i], pow(w, .8)) / 255), art = 1 + (F.muster || 0) * .1 + (F.stachel ? .01 : 0) + (F.basis.length > 4 ? .02 : 0); let p, k, e;
    if (s) { p = [q.p[0], q.p[1], 0]; const b = F_PAAR + (F.knochen || 0) * 2 + (s > 0 ? 0 : 1), pa = F.paar[3] || F.basis[0], woelb = (F.woelb ?? .16) * q.l * q.l * 6; p = [p[0] + pa[0], p[1] - pa[1], (-woelb) * s]; k = [b, b, 0]; e = [p[0] + (q.a[0] - pa[0]), p[1] - (q.a[1] - pa[1]), p[2], nr]; }
    else { const z = dick * seite * sqrt(max(0, 1 - pow(2 * u - 1, 2))) * (1 - w * w * .9); p = [q.p[0], q.p[1], z]; const tt = -q.p[0]; k = wirbel(max(bt, F.steif ? bt : mi(bt, tt, .85))); e = [q.p[0] + q.a[0], q.p[1] - q.a[1], 0, nr]; }
    return [p, dick ? v.e([.05, .1, seite]) : [0, 0, s || 1], [u, w, art, u * st], f, k, e]; }, !dick, false);
}
/* Haltung eines Fisches aus Welle, Bogen und Flossenstellung.
   h: { phase, schlag (Ausschlag der Schwanzflosse zu einer Seite), welle (Länge), bogen (Krümmung), heben (Schwanz hoch oder tief), maul, atem, brust: [[dreh, spreiz, neig] rechts, links], bauch, falt } */
const huelle = s => .20 - .82 * s + 1.62 * s * s; /* Hin und Her entlang des Körpers: Kopf wenig, Nacken am wenigsten, Schwanz am meisten (Forelle, Videler und Hess 1984) */
function fischhaltung(A, h) {
  const k = [], L = 1 / (WIRBEL - 1), P = [], W = [], stelle = s => h.schlag * huelle(s) * sin(2 * PI * s / (h.welle || .85) - h.phase); let x = 0, y = 0, z = 0, i;
  for (i = 0; i < WIRBEL; i++) { const s = ruhe(i), e = .01, st = gl_(.16, .5, s), dz = (stelle(s + e) - stelle(s - e)) / (2 * e), gier = Math.atan(dz) + (h.bogen || 0) * (s - .3) * st * 1.6, nick = (h.heben || 0) * gl_(.35, 1, s) * (s - .3); W.push([gier, nick]); if (i) { const g = (W[i - 1][0] + gier) / 2, q = (W[i - 1][1] + nick) / 2; x -= L * cos(g) * cos(q); y += L * sin(q); z += L * sin(g) * cos(q); } P.push([x, y, z]); }
  /* Dreh- und Angelpunkt bei einem Drittel der Länge */ const a = 9, o = [P[a][0] + ruhe(a), P[a][1], P[a][2] - stelle(ruhe(a))];
  for (i = 0; i < WIRBEL; i++) { /* Ort · Dreh y · Dreh z · Ort, ausmultipliziert */ const c = cos(W[i][0]), s = sin(W[i][0]), cn = cos(W[i][1]), sn = sin(W[i][1]), r = ruhe(i); k.push([c * cn, c * sn, s, P[i][0] - o[0] + r * c * cn, -sn, cn, 0, P[i][1] - o[1] - r * sn, -s * cn, -s * sn, c, P[i][2] - o[2] - r * s * cn]); }
  const H = haut(A), [ml, , y1] = A.maul; k.push(K.mal(k[1], K.ort(-ml, y1, 0), K.z(-(h.maul || 0)), K.ort(ml, -y1, 0)));
  for (const F of A.flossen) if (F.paar) { const nr = F_PAAR + (F.knochen || 0) * 2, pa = F.paar[3] || F.basis[0], st = (F.knochen ? h.bauch : h.brust) || [[0, 0, 0], [0, 0, 0]]; [1, -1].forEach((s, j) => { const w = st[j] || st[0], b = k[kl(Math.round(pa[0] * (WIRBEL - 1)), 0, WIRBEL - 1)]; k[nr + j] = K.mal(b, K.ort(-pa[0], pa[1], s * F.paar[0]), K.y(s * (F.paar[1] + w[1])), K.z(w[0]), K.x(s * ((F.paar[2] || 0) + w[2]))); }); }
  for (i = 0; i < F_PAAR + 4; i++) k[i] ||= K.eins();
  return { k, falt: h.falt || [], zeit: h.zeit || 0, atem: h.atem || 0 };
}
/* ---------- Zeichnen ---------- */
const MAXK = 58;
const KNOCHEN = `layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec4 aM;layout(location=3)in vec3 aF;layout(location=4)in vec3 aK;layout(location=5)in vec4 aE;
uniform mat4 uM,uV;uniform vec4 uK[${MAXK * 3}];uniform float uFalt[8],uZeit,uAtem;
void haut(out vec3 p,out vec3 n){p=aP;n=aN;bool fl=aM.z>=1.&&aM.z<2.;if(fl){int f=int(aE.w+.5);float w=uFalt[f],c=cos(w),s=sin(w);vec3 e=vec3(c*aE.x-s*aE.y,s*aE.x+c*aE.y,aE.z);p=p-aE.xyz+e;float l=aM.y;p.z+=(sin(aM.x*7.+uZeit*3.1+aM.y*2.)*.6+sin(aM.x*13.-uZeit*4.3)*.4)*.007*l*l;}
else if(aM.z<.5){float r=aM.x-aF.x;p.z+=sign(p.z)*uAtem*exp(r*30.)*step(r,.0)*(1.-smoothstep(.3,.9,abs(aM.y+.1)));}
int a=int(aK.x+.5)*3,b=int(aK.y+.5)*3;vec4 A=mix(uK[a],uK[b],aK.z),B=mix(uK[a+1],uK[b+1],aK.z),C=mix(uK[a+2],uK[b+2],aK.z);vec4 q=vec4(p,1.);p=vec3(dot(A,q),dot(B,q),dot(C,q));n=vec3(dot(A.xyz,n),dot(B.xyz,n),dot(C.xyz,n));}`;
const VS = `#version 300 es
precision highp float;precision highp int;${KNOCHEN}
uniform mat4 uL;out vec3 vP,vN,vO,vF,vS;out vec4 vM;
void main(){vec3 p,n;haut(p,n);vO=aP;vM=aM;vF=aF;vec4 w=uM*vec4(p,1.);vP=w.xyz;vN=mat3(uM)*n;vec4 l=uL*vec4(vP,1.);vS=l.xyz*.5+.5;gl_Position=uV*w;}`;
const VSS = `#version 300 es
precision highp float;precision highp int;${KNOCHEN}
void main(){vec3 p,n;haut(p,n);gl_Position=uV*uM*vec4(p,1.);}`;
/* Gemeinsam mit der Bühne: Rauschen, Lichtnetz der Wellen, Dunst des Wassers, Schatten, Farbe */
const GEMEIN = `precision highp float;precision highp int;precision highp sampler2DShadow;uniform vec3 uSonne,uSF,uHimmel,uGrund,uAuge;uniform vec4 uDunst;uniform float uNetz,uZeit,uSpiegel,uWelle;uniform sampler2DShadow uSchat;uniform float uSchatt;
/* Zufall aus den Bits, bleibt auch bei großen Zahlen gleichmäßig */float h1(vec2 p){uvec2 q=floatBitsToUint(p)*uvec2(1597334673u,3812015801u);uint n=(q.x^q.y)*1597334673u;n=(n^(n>>16))*2246822519u;n^=n>>13;return float(n>>8)/16777215.;}
float n2(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
float n3(vec3 p){vec3 i=floor(p),f=p-i;f=f*f*(3.-2.*f);vec2 a=i.xy+i.z*vec2(37.,17.);vec2 b=a+vec2(37.,17.);return mix(mix(mix(h1(a),h1(a+vec2(1,0)),f.x),mix(h1(a+vec2(0,1)),h1(a+1.),f.x),f.y),mix(mix(h1(b),h1(b+vec2(1,0)),f.x),mix(h1(b+vec2(0,1)),h1(b+1.),f.x),f.y),f.z);}
float fb3(vec3 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n3(p+31.);p=mat3(1.2,1.3,-.9,-1.4,1.4,.3,.8,.6,1.7)*p+5.1;a*=.5;}return s;}
float netz(vec3 P){/* Lichtnetz: Wellen brechen die Sonne, die Linien wandern */vec2 q=(P.xz-uSonne.xz/uSonne.y*P.y)*uWelle;float t=uZeit*.55+20.;vec2 p=mod(q*6.2832,6.2832)-250.,i=p;float c=1.;for(int n=0;n<4;n++){float a=t*(1.-3.5/float(n+1));i=p+vec2(cos(a-i.x)+sin(a+i.y),sin(a-i.y)+cos(a+i.x));c+=1./length(vec2(p.x/(sin(i.x+a)/.005),p.y/(cos(i.y+a)/.005)));}c=1.17-pow(c/4.,1.4);return clamp(pow(abs(c),8.),0.,1.6);}
float schat(vec3 S,float nl){if(uSchatt<.5||S.x<0.||S.x>1.||S.y<0.||S.y>1.)return 1.;float s=0.,b=.0016+.003*(1.-nl);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)s+=texture(uSchat,vec3(S.xy+vec2(x,y)*.0014,S.z-b));return s/9.;}
vec3 umgebung(vec3 R){float y=R.y;vec3 c=mix(uHimmel*.62,uHimmel*1.55,smoothstep(.05,.95,y));return mix(uGrund,c,smoothstep(-.45,.12,y));}
vec3 dunst(vec3 c,vec3 P){float d=length(P-uAuge);return mix(uDunst.rgb,c,exp(-max(0.,d-uSpiegel)*uDunst.w));}
vec3 ton(vec3 c){c=max(c,0.);c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,.80);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));return mix(c,c*c*(3.-2.*c),.38);}`;
const FS = () => `#version 300 es
${GEMEIN}
in vec3 vP,vN,vO,vF,vS;in vec4 vM;out vec4 o;
uniform int uMuster;uniform vec3 uFa[6];uniform vec4 uSch,uAug;uniform vec3 uNas,uAu3;uniform float uSaat,uMaul,uAlpha;
/* Tupfen auf verschobenem Raster: Abstand in Zellen, z Zufallszahl */
float tupf(vec2 p,float da,out float z){vec2 i=floor(p);float d=9.;z=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 c=i+vec2(x,y);if(h1(c+uSaat)>da)continue;vec2 m=c+.5+.34*(vec2(h1(c+3.1),h1(c+7.7))*2.-1.);float e=length((p-m)*vec2(1.,.92))/(.72+.5*h1(c+5.5));if(e<d){d=e;z=h1(c+9.2);}}return d;}
vec3 beule(vec3 N,vec3 P,float h){vec3 a=dFdx(P),b=dFdy(P),r1=cross(b,N),r2=cross(N,a);float d=dot(a,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*N-g);}
void main(){vec3 V=normalize(uAuge-vP),N=normalize(vN);if(dot(N,V)<0.&&vM.z>=1.&&vM.z<1.9)N=-N;float st=vM.z,t=vM.x,q=vM.y,se=sign(vO.z);vec3 c=vec3(.5);float al=1.,silber=0.,rau=.42,spek=.045,durch=0.,h=0.,ao=1.;
if(st<.5){/* Haut eines Fisches. t entlang, q oben 1 unten -1, bo Weg vom Rücken */float bo=vM.w,k=vF.x,y=vO.y;vec2 S=vec2(t,bo);vec3 O=vO+uSaat;float gro=fb3(O*14.);
  float ru=smoothstep(.10,.92,q+.22*(gro-.5)),ba=smoothstep(-.30,-.92,q+.12*(gro-.5)),kh=1./vF.z;ru*=mix(.30,1.,smoothstep(.004,.070,t));c=mix(uFa[1],uFa[0],ru);c=mix(c,uFa[2],ba);silber=uSch.z*(1.-ru*.8)*(1.-.45*ba);/* Tangenten der Haut für Schuppen */vec3 px=dFdx(vP),py=dFdy(vP);vec2 ux=dFdx(S),uy=dFdy(S);vec3 e1=cross(py,N),e2=cross(N,px),Tt=e1*ux.x+e2*uy.x,Tb=e1*ux.y+e2*uy.y;float im=1./sqrt(max(max(dot(Tt,Tt),dot(Tb,Tb)),1e-20));Tt*=im;Tb*=im;vec2 kipp=vec2(0.);
  float kopf=1.-smoothstep(k-.003,k+.003,t);
  /* Schuppen: versetzte Reihen, die vordere liegt über der hinteren */
  float pix=max(fwidth(t),fwidth(bo))*uSch.x;if(uSch.y>0.){vec2 g=vec2(t*uSch.x,bo*uSch.x*1.12);float an=(1.-kopf)*(1.-smoothstep(.30,.75,pix))*smoothstep(1.,.92,abs(q));float d=1.;vec2 zi=vec2(0.),ne=vec2(0.);for(int i=2;i>=-1;i--){float x=floor(g.x)-float(i),oy=.5*mod(x,2.),yy=floor(g.y-oy)+.5+oy;vec2 e=vec2((g.x-x-.1)/1.55,(g.y-yy)/.62);float l=length(e);if(l<1.&&e.x>-.2){d=l;zi=vec2(x,yy);ne=e;break;}}
    float ka=smoothstep(.70-pix*.4,.98,d);kipp=(vec2(-.22,.0)+ne*vec2(.30,.42)*smoothstep(.35,1.,d))*uSch.y*an;c*=1.-.34*uSch.y*ka*an;c*=1.+.14*(h1(zi)-.5)*an*min(1.,uSch.y*2.);silber*=1.+(.5*(h1(zi+4.)-.5)-.35*ka)*an;}
  /* Seitenlinie */float sl=abs(q-.12+.10*t);c*=1.-.30*(1.-kopf)*smoothstep(.030,.012,sl)*step(.35,fract(t*uSch.x*.5))*(1.-smoothstep(.3,.8,pix));
  if(uMuster==1){/* Bachforelle */float z,z2;vec2 g=vec2(t*36.,bo*36.)+vec2(0.,se*13.);float d=tupf(g,mix(.55,.66,kopf),z),an=smoothstep(-.30,.12,q+.3*(z-.5))*step(.05,t);an*=mix(1.,step(-.55,q)*smoothstep(.075,.10,t),kopf)*smoothstep(1.9,2.4,length(vec3(vO.xy,abs(vO.z))-uAu3)/uAug.w);
    float r=mix(.19,.30,z),hof=smoothstep(r+.17,r+.07,d)*(1.-smoothstep(.55,.85,q))*(1.-kopf*.5);c=mix(c,uFa[4],hof*an*.34);c=mix(c,vec3(.022,.014,.012),smoothstep(r+.05,r-.05,d)*an*mix(.97,.88,kopf));
    /* rote Tupfen in zwei losen Reihen an der Seite */float re=floor(bo*19.);vec2 g2=vec2(t*19.+.5*re+se*.23,bo*19.+.18*sin(t*21.));vec2 ce=floor(g2),m2=ce+.5+.22*(vec2(h1(ce+uSaat),h1(ce+2.7))-.5);float d2=length(g2-m2),qm=q-(m2.y-g2.y)/19.*kh,tm=t+(m2.x-g2.x)/19.,be=smoothstep(.40,.30,abs(qm-.02))*step(k+.025,tm)*step(tm,.83)*step(.22,h1(ce+6.1));c=mix(c,uFa[4],smoothstep(.31,.20,d2)*be*.46);c=mix(c,uFa[5],smoothstep(.19,.13,d2)*be*.95);
    /* Netz feiner Marmorierung am Rücken, Wange heller, Goldschimmer */c*=1.-.24*smoothstep(.45,.7,fb3(O*46.))*ru;c=mix(c,uFa[2]*vec3(.95,.86,.66),kopf*smoothstep(.02,-.5,q)*.45);c=mix(c,uFa[0]*vec3(.8,.85,.7),kopf*smoothstep(-.1,.55,q)*.6);}
  if(uMuster==2){/* Äsche: dunkle Linien zwischen den Schuppenreihen, wenige schwarze Punkte vorn */float ro=abs(fract(bo*uSch.x*1.12)-.5)*2.,li=smoothstep(.45,.95,ro);c=mix(c,c*vec3(.36,.36,.34),li*(1.-kopf)*(1.-smoothstep(-.35,-.75,q)*.8)*.85*(1.-smoothstep(.5,1.4,pix)*.5));float z,d=tupf(vec2(t*46.,bo*46.)+se*5.,.17,z);float an=(1.-smoothstep(.36,.52,t))*smoothstep(k,k+.02,t)*smoothstep(-.35,.1,q);c=mix(c,vec3(.018),smoothstep(.24,.17,d)*an);
    c=mix(c,uFa[4],smoothstep(.16,.05,abs(q+.62))*(1.-kopf)*smoothstep(.2,.3,t)*(1.-smoothstep(.45,.62,t))*.55);c+=(vec3(.10,.03,.12)*smoothstep(.4,.7,gro)+vec3(.0,.05,.06)*smoothstep(.6,.35,gro))*silber*.5;c=mix(c,mix(uFa[1],vec3(.36,.25,.27),.55),kopf*smoothstep(.55,.0,abs(q+.1))*smoothstep(k-.10,k-.03,t)*.7);c*=1.-kopf*(.30*smoothstep(-.2,.5,q)+.35*smoothstep(.55,.70,fb3(O*70.))*smoothstep(-.4,.2,q));}
  if(uMuster==3){/* Elritze: dunkles Band, Goldstrich darüber, Fleck an der Schwanzwurzel */float ma=smoothstep(.28,.70,fb3(O*vec3(38.,62.,38.))),w=.5+.5*sin(t*56.+2.6*(ma-.5)+4.*n2(vec2(t*17.,se)));float band=smoothstep(.36,.14,abs(q-.05+.34*(ma-.5)))*smoothstep(k-.02,k+.05,t);c=mix(c,uFa[4],band*mix(.34,.96,smoothstep(.22,.72,w*.62+ma*.55))*(1.-.35*smoothstep(.45,.22,t)));c=mix(c,uFa[5],smoothstep(.13,.05,abs(q-.50))*smoothstep(k-.01,k+.05,t)*.68);silber+=.25*smoothstep(.12,.05,abs(q-.50))*(1.-kopf);
    c=mix(c,vec3(.016,.014,.010),smoothstep(.022,.013,length(vec2(t-.835,(y-.0)*1.15)))*.9);c*=1.-.62*smoothstep(.52,.66,fb3(O*66.))*ru;c=mix(c,vec3(.03,.026,.016),smoothstep(.45,.85,.5*ma+.6*n2(vec2(t*36.,3.)))*smoothstep(.55,.90,q)*.7);c*=1.-.30*smoothstep(.52,.62,fb3(O*110.))*(1.-ba)*(1.-kopf*.4);c=mix(c,vec3(.65,.60,.46),smoothstep(.013,.007,abs(t-k))*smoothstep(.45,.1,abs(q+.05))*.5);}
  if(uMuster==4){/* Groppe: marmoriert, drei bis vier dunkle Sättel, keine Schuppen */float m1=smoothstep(.27,.70,fb3(O*15.)),m2=smoothstep(.27,.70,fb3(O*50.));float w=t*6.6+.35*(m1-.5)*2.+.25;c*=.80+.30*smoothstep(.3,.7,fb3(O*26.+9.));float sat=smoothstep(.10,.62,sin(w*6.2832*.62))*smoothstep(.27,.34,t)*smoothstep(-.55,.15,q+.8*(m1-.5));c=mix(c,uFa[4],sat*.88);c=mix(c,uFa[4],smoothstep(.38,.62,m2+.45*(m1-.5))*(1.-ba*.8)*.80);c=mix(c,uFa[5],smoothstep(.66,.95,1.-m1+.55*(.5-m2))*(1.-sat)*(1.-ba)*.50);h+=.0016*m2+.0006*n3(O*140.);}
  N=normalize(N+Tt*kipp.x+Tb*kipp.y);
  /* Kiemenspalt, Vordeckel, Maul, Nasenloch */float f=smoothstep(-1.,-.72,q)*(1.-smoothstep(.45,.82,q));float kd=t-k;ao*=1.-.62*f*smoothstep(.014,.0,kd)*step(-.0015,kd);c*=1.+.22*f*smoothstep(-.012,-.002,kd)*step(kd,-.001);float vk=k-.048-.02*q*q;ao*=1.-.11*f*smoothstep(.008,.0,abs(t-vk));h-=.0005*f*smoothstep(.010,.0,abs(t-vk));c*=1.-.16*kopf*(fb3(O*90.)-.35);silber=mix(silber,uSch.w,kopf*(1.-ru)*.75);
  float my=y-vF.y;if(t<uMaul*1.05){float e=1.-smoothstep(uMaul*.92,uMaul*1.04,t),fw=fwidth(y)+.0004;c=mix(c,c*.10+vec3(.012,.004,.003),e*smoothstep(.0024+fw,.0010,abs(my)));c=mix(c,c*1.18,e*smoothstep(.012,.004,abs(my-.008))*.5);}
  float nl=length(vec3(vO.xy,abs(vO.z))-uNas);c*=1.-.8*smoothstep(.0045,.0022,nl);
  /* Augenhöhle */float ad=length(vec3(vO.xy,abs(vO.z))-uAu3)/uAug.w;ao*=1.-.55*smoothstep(1.32,1.0,ad);
  rau=mix(.34,.46,ru);spek=.045;
}else if(st<1.9){/* Flosse: q vom Ansatz zum Rand, vM.w zählt die Strahlen */float w=vM.w,mu=floor((st-1.)*10.+.05),v=q,rest=fract((st-1.)*10.+.02),ste=step(.07,rest)*step(rest,.17);float gab=smoothstep(.45,.75,v),ra1=abs(fract(w)-.5)*2.,ra2=abs(fract(w*2.)-.5)*2.,ra=mix(ra1,ra2,gab*.75),fw=fwidth(w);
  float za=ste*.30*(1.-smoothstep(.0,.8,ra1))+.05*(1.-ra1)+.03*n2(vec2(w*3.,1.));if(v>1.-za)discard;float str=smoothstep(.62,.92,ra);str=mix(str,.35,smoothstep(.35,.9,fw));c=vF;c*=mix(1.18,.62,str);c*=1.-.16*step(.5,fract(v*26.+.5*floor(w)))*str;al=mix(.52,.94,str);al=mix(al,.99,smoothstep(.34,.0,v));al*=1.-.18*smoothstep(.75,1.,v);durch=.6;if(rest>.17){/* Schwanz: die Haut läuft in die Strahlen aus */float q2=1.-2.*t;vec3 k0=mix(uFa[1],uFa[0],smoothstep(.10,.92,q2));k0=mix(k0,uFa[2],smoothstep(-.30,-.92,q2));if(uMuster==4)k0=mix(k0,uFa[4],.35);float a0=smoothstep(.42,.02,v+.14*(ra-.5));c=mix(c,k0*.92,a0);al=max(al,a0);}
  if(mu>.5&&mu<1.5){float z,d=tupf(vec2(-vO.x*46.,vO.y*46.),.55,z);float e=smoothstep(.36,.24,d);c=mix(c,vec3(.025,.015,.012),e*.88);al=max(al,e*.92);}/* Forellenrücken */
  if(mu>1.5&&mu<2.5){/* Fahne der Äsche: Reihen rötlicher Augenflecken, roter Saum */float ro=v*5.2-.4,wz=floor(w)+.5;vec2 f=vec2(fract(w)-.5,fract(ro)-.5);float e=smoothstep(.42,.26,length(f*vec2(.95,1.25)))*smoothstep(.12,.25,v)*(1.-smoothstep(.84,.90,v));e*=.55+.45*n2(vec2(w*1.7,ro*2.3));c=mix(c,mix(vec3(.16,.030,.035),vec3(.25,.05,.03),v),e*.85);c=mix(c,vec3(.05,.04,.07),smoothstep(.13,.02,abs(length(f*vec2(.95,1.25))-.42))*.45*step(.12,v));al=max(al,e*.92);c=mix(c,vec3(.36,.07,.05),smoothstep(.88,.96,v)*.8);}
  if(mu>2.5&&mu<3.5){/* gebänderte Strahlen der Groppe */float b=smoothstep(.25,.6,sin(v*19.+.8*n2(vec2(w*.8,2.))*3.));c=mix(c,vec3(.055,.040,.022),b*mix(.40,.86,str));al=mix(al,min(1.,al+.25),b);}
  if(mu>3.5&&mu<4.5){c=mix(c,vec3(.74,.70,.62),smoothstep(.10,.03,t)*.85);al=max(al,smoothstep(.12,.03,t)*.95);}/* weißer Vorderrand */
  if(mu>4.5&&mu<5.5){c=mix(c,uFa[5]*1.15,smoothstep(.55,1.,v)*.42);al=1.;durch=.3;}/* Fettflosse */
  if(mu>5.5){/* Fleck am Ansatz der Schwanzflosse bei der Elritze */c=mix(c,vec3(.03,.026,.018),smoothstep(.22,.05,v)*smoothstep(.30,.12,abs(t-.5))*.85);}
  rau=.38;spek=.035;
}else if(st<2.5){/* Auge: große Pupille, schmaler Goldrand, Glanz der Hornhaut */vec2 e=vM.xy;float r=length(e*vec2(1.,1.06)+vec2(-.05,.0)),fw=fwidth(r)+.012;if(uMuster==2)r=length(e*vec2(1.,1.12));float pu=uFa[3].x;vec3 ir=vF*(.72+.55*n2(vec2(atan(e.y,e.x)*5.,r*7.)));ir*=mix(1.,.38,smoothstep(.1,.85,e.y));c=mix(vec3(.004,.005,.006),ir,smoothstep(pu-fw,pu+fw,r));c=mix(c,uFa[5]*.9,smoothstep(.07,.02,abs(r-pu-.055))*.55*step(pu,r));c*=1.-.75*smoothstep(.70,.93,r);if(uMuster==4)c=mix(c,uFa[0]*.7,smoothstep(.62,.80,r)*smoothstep(-.1,.5,e.y));rau=.09;spek=.07;silber=.10*smoothstep(pu,pu+.1,r);
}else if(st<3.5){/* Panzer des Krebses */int mu=int(vM.w+.5);vec3 O=vO;float g=smoothstep(.2,.75,fb3(O*24.+uSaat)),ko=n3(O*170.);c=vF*(.62+.70*g);c=mix(c,c*vec3(.62,.72,.80),smoothstep(.4,.7,fb3(O*9.+3.))*.6);h=.0007*g+.0008*smoothstep(.45,.9,ko);
  if(mu==1){/* Brustpanzer: Nackenfurche, zwei Längsnähte */float x=-O.x,fu=x-(.262-.95*O.z*O.z*8.);h-=.0048*smoothstep(.014,.0,abs(fu));ao*=1.-.42*smoothstep(.012,.0,abs(fu));float na=smoothstep(.0045,.0,abs(abs(O.z)-.011-.35*pow(max(0.,x-.36),1.6)))*smoothstep(.275,.30,x)*step(.0,O.y);ao*=1.-.35*na;h-=.0015*na;c=mix(c,vF*vec3(1.35,1.05,.72),smoothstep(-.01,-.075,O.y)*.75);}
  if(mu==2){float e=smoothstep(.80,.98,t);c=mix(c,c*vec3(1.5,.95,.62),e*.6);ao*=1.-.35*smoothstep(.12,.0,t);}
  if(mu==3){/* Schere: gekörnt, Unterseite rot */float ko2=smoothstep(.50,.80,n3(O*125.));h+=.0020*ko2;c*=1.+.38*ko2*step(-.004,O.y);c=mix(c,uFa[4],smoothstep(.0,-.020,O.y)*.8);}
  if(mu==4)c=mix(c,uFa[4],.85);if(mu==5)c=mix(c,uFa[5],.55*(1.-t));if(mu==6){c*=.75+.5*step(.4,fract(t*34.));}
  if(mu==7){/* Schwanzfächer: Rippen und Fransen */h+=.0016*abs(sin(t*3.14*1.));c=mix(c,uFa[5]*.8,smoothstep(.86,1.,vM.x)*.5);}
  rau=.24;spek=.055;silber=0.;
}else if(st<4.5){/* Steinchen im Köcher, jedes in einer Farbe */float g=fb(vO.xy*40.+vO.z*31.),sp=n2(vO.xy*160.+vO.z*90.);c=vF*(.70+.55*g)*(.86+.28*sp);h=.0022*g;rau=.42;spek=.05;ao*=vM.w;
}else if(st<5.5){/* Insektenhaut */float g=n2(vO.xy*60.+vO.z*40.);c=vF*(.8+.4*g);if(vM.w>.5){float z,d=tupf(vec2(vM.y*4.,vM.x*9.),.8,z);c=mix(c,c*.35,smoothstep(.34,.22,d)*.75);}ao*=1.-.45*smoothstep(.06,.0,vM.x)-.2*smoothstep(.93,1.,vM.x);rau=.24;spek=.05;
}else if(st<6.5){c=vF;rau=.05;spek=.09;}/* Stielaugen */
else{c=vF;rau=.5;}
  if(h!=0.)N=beule(N,vP,h*length(uMassV));
  float nl=dot(N,uSonne),nv=max(dot(N,V),.001),s=schat(vS,max(nl,0.));vec3 so=uSF*s;if(uNetz>0.)so*=1.+uNetz*(netz(vP)*2.6-.55);
  vec3 H=normalize(uSonne+V);float nh=max(dot(N,H),0.),a2=rau*rau;a2*=a2;float D=a2/(3.1416*pow(nh*nh*(a2-1.)+1.,2.)),fr=pow(1.-nv,5.);
  vec3 R=reflect(-V,N),him=mix(uGrund,uHimmel,N.y*.5+.5);float hl=mix(max(nl,0.),max(nl*.6+.4,0.),.35);
  vec3 li=c*(him*ao+so*hl*mix(1.,ao,.5));if(durch>0.)li+=c*so*max(-nl,0.)*durch+c*him*.25;
  vec3 um=umgebung(R)*ao;vec3 gl=um*mix(vec3(spek),vec3(1.),fr*.55)*(1.-rau*.8)+so*D*mix(spek,1.,fr)*max(nl,0.)*.30;
  silber*=smoothstep(.0,.16,dot(c,vec3(.33)));if(silber>0.){vec3 ti=mix(vec3(1.),normalize(c+.02)*1.7,.55);li=mix(li,(um*1.05+so*max(nl,0.)*.32+him*.25)*ti*.72,clamp(silber,0.,.92));gl+=so*pow(nh,26.)*silber*.35;}
  vec3 ou=dunst(li+gl,vP);if(st>=1.&&st<1.9)al=clamp(al+fr*.25,0.,1.);o=vec4(ton(ou),1.)*(al*uAlpha);}`;
const programme = new WeakMap(), QUELLE = () => FS().replace("uniform int uMuster;", "uniform int uMuster;uniform vec3 uMassV;");
/* Sparsamer Shader für kleine Tiere: weniger Rauschen, weicher Schatten aus einer Probe, kein eigenes Lichtnetz */
const sparsam = q => { const r = (a, b) => { if (!q.includes(a)) throw Error("Wasser3D: sparsam " + a); q = q.replaceAll(a, b); }; r("for(int i=0;i<5;i++)", "for(int i=0;i<3;i++)"); r("for(int n=0;n<4;n++)", "for(int n=0;n<2;n++)"); r("c/4.,1.4", "c/2.,1.4"); r("for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)s+=texture(uSchat,vec3(S.xy+vec2(x,y)*.0014,S.z-b));return s/9.;", "return texture(uSchat,vec3(S.xy,S.z-b));"); return q; };
/* Übersetzen in zwei Schritten: anstoßen und erst abfragen, wenn der Treiber fertig ist. Abfragen davor hielte die Seite an */
function anstoss(gl, vs, fs) { const p = gl.createProgram(), S = [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].map(([a, q]) => { const s = gl.createShader(a); gl.shaderSource(s, q); gl.compileShader(s); gl.attachShader(p, s); return s; }); gl.linkProgram(p); const o = {}; return { p, S, u: n => o[n] === undefined ? o[n] = gl.getUniformLocation(p, n) : o[n] }; }
function pruefe(gl, P) { if (!P.ok) { if (!gl.getProgramParameter(P.p, gl.LINK_STATUS)) throw Error("Wasser3D: " + (P.S.map(s => gl.getShaderInfoLog(s)).join(" ") || gl.getProgramInfoLog(P.p))); P.ok = 1; } return P; }
function programm(gl) {
  let E = programme.get(gl); if (E) return E; const hole = (n, fs, vs = VS) => { let P; return { get stoss() { return P ||= anstoss(gl, vs, fs()); }, get da() { return pruefe(gl, this.stoss); } }; };
  const bild = hole(0, QUELLE), klein = hole(0, () => sparsam(QUELLE())), schat = hole(0, () => "#version 300 es\nprecision highp float;void main(){}", VSS);
  E = { roh: { bild, klein, schat }, get bild() { return bild.da; }, get klein() { return klein.da; }, get schat() { return schat.da; }, bau: (vs, fs) => pruefe(gl, anstoss(gl, vs, fs)), gpu: {} }; programme.set(gl, E); return E;
}
/* Licht und Wasser für jedes Programm setzen, das GEMEIN enthält */
function licht(gl, P, L) { const B = L.licht, W = L.wasser || {}; gl.uniform3fv(P.u("uSonne"), B.sonne); gl.uniform3fv(P.u("uSF"), B.sf); gl.uniform3fv(P.u("uHimmel"), B.himmel); gl.uniform3fv(P.u("uGrund"), B.grund); gl.uniform3fv(P.u("uAuge"), L.auge); gl.uniform4fv(P.u("uDunst"), W.dunst || [0, 0, 0, 0]); gl.uniform1f(P.u("uNetz"), W.netz || 0); gl.uniform1f(P.u("uSpiegel"), W.ab || 0); gl.uniform1f(P.u("uWelle"), W.welle || 2.4); gl.uniform1f(P.u("uZeit"), L.haltung ? L.haltung.zeit : L.zeit || 0); gl.uniform1f(P.u("uSchatt"), B.schatten ? 1 : 0); gl.uniform1i(P.u("uSchat"), 1); if (B.uL) gl.uniformMatrix4fv(P.u("uL"), false, B.uL); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, B.schatten || null); gl.activeTexture(gl.TEXTURE0); }
const lin = c => c.map(x => pow(x / 255, 2.2)), ARTEN = {}, netze = {};
/* Feinheit nach der Länge auf dem Bildschirm in Gerätepunkten: 0 klein, 1 mittel, 2 ganz nah */
const STUFEN = [.24, .42, 1], stufe = px => px < 130 ? 0 : px < 520 ? 1 : 2;
function netz(id, st = 2) { const A = ARTEN[id], n = id + st; if (!netze[n]) { const N = new Netz(); FEIN = STUFEN[st]; try { A.bau ? A.bau(N) : fisch(A, N); } finally { FEIN = 1; } for (let i = 0; i < N.V.length; i += B) for (let j = 10; j < 13; j++) if (N.V[i + 8] >= 1) N.V[i + j] = pow(max(0, N.V[i + j]), 2.2); const I = N.fest.concat(N.zart); netze[n] = { V: new Float32Array(N.V), I: N.n < 65536 ? new Uint16Array(I) : new Uint32Array(I), nF: N.fest.length, nZ: N.zart.length }; } return netze[n]; }
/* Alles vorbereiten, ohne die Seite anzuhalten: Netze rechnet ein Worker, Shader übersetzt der Treiber nebenher.
   lade(gl, [[id, px], …], pfad) → Promise. Erst danach neu() aufrufen. pfad: Ordner der Skripte */
let werk, nr = 0; const unterwegs = {}; const wartet = new Map();
function rechne(id, st, pfad) { const n = id + st; if (netze[n]) return Promise.resolve(); if (unterwegs[n]) return unterwegs[n]; if (typeof Worker !== "function") { netz(id, st); return Promise.resolve(); }
  return unterwegs[n] = new Promise(ja => { const selbst = () => { werk = null; for (const [k, f] of wartet) { wartet.delete(k); f(); } }; try { werk ||= Object.assign(new Worker(pfad + "wasser3d-werk.js"), { onmessage: e => { const { k, n, Q } = e.data; netze[n] ||= Q; wartet.get(k)?.(); wartet.delete(k); }, onerror: selbst }); const k = ++nr; wartet.set(k, ja); werk.postMessage({ k, id, st }); } catch { selbst(); ja(); } }); }
async function lade(gl, L, pfad = "js/") {
  const E = programm(gl), S = L.map(([id, px]) => [id, stufe(px)]), ext = gl.getExtension("KHR_parallel_shader_compile"), P = [...new Set(S.map(([, st]) => st < 2 ? "klein" : "bild"))].map(n => E.roh[n].stoss);
  await Promise.all(S.map(([id, st]) => rechne(id, st, pfad))); if (werk && !wartet.size) { werk.terminate(); werk = null; }
  if (ext) while (!gl.isContextLost() && P.some(q => !gl.getProgramParameter(q.p, ext.COMPLETION_STATUS_KHR))) await new Promise(f => setTimeout(f, 30));
  for (const [id, st] of S) { await new Promise(f => setTimeout(f, 0)); speicher(gl, id, st); }
}
/* Puffer auf der Grafikkarte, alle Tiere einer Art teilen sie sich */
function speicher(gl, id, st) { const G = programm(gl).gpu, n = id + st; if (G[n]) return G[n]; const Q = netz(id, st), va = gl.createVertexArray(), b1 = gl.createBuffer(), b2 = gl.createBuffer(); gl.bindVertexArray(va); gl.bindBuffer(gl.ARRAY_BUFFER, b1); gl.bufferData(gl.ARRAY_BUFFER, Q.V, gl.STATIC_DRAW); let o = 0; [3, 3, 4, 3, 3, 4].forEach((n, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, B * 4, o); o += n * 4; }); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b2); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, Q.I, gl.STATIC_DRAW); gl.bindVertexArray(null); return G[n] = { va, b1, b2, nF: Q.nF, nZ: Q.nZ, typ: Q.I.BYTES_PER_ELEMENT === 2 ? gl.UNSIGNED_SHORT : gl.UNSIGNED_INT, breite: Q.I.BYTES_PER_ELEMENT, zahl: 0 }; }
/* px: Länge auf dem Bildschirm in Gerätepunkten, bestimmt die Feinheit. Ohne Angabe volle Feinheit */
function neu(gl, id, saat, px = 9999) {
  const A = ARTEN[id]; saat ??= A.saaten ? A.saaten[floor(Math.random() * A.saaten.length)] : Math.random() * 40; const E = programm(gl), st = stufe(px), Q = speicher(gl, id, st); Q.zahl++;
  const FB = new Float32Array(A.farben.flatMap((f, i) => i === 3 && A.auge ? [A.auge.pupille ?? .55, 0, 0] : lin(f))), au3 = A.auge ? haut(A).punkt(A.auge.t, asin(A.auge.s)) : [9, 9, 9], nas = A.auge ? haut(A).punkt(A.auge.t * .50, asin(min(.9, A.auge.s + .12))) : [9, 9, 9], KF = new Float32Array(MAXK * 12), FA = new Float32Array(8), ag = A.auge ? [A.auge.t, A.auge.s, haut(A).punkt(A.auge.t, asin(A.auge.s))[1], A.auge.r] : [0, 0, 0, 1];
  const gemein = (P, L) => { gl.useProgram(P.p); gl.uniformMatrix4fv(P.u("uM"), false, L.M); { const H = L.haltung.k; for (let i = 0; i < H.length; i++) KF.set(H[i], i * 12); } gl.uniform4fv(P.u("uK"), KF); FA.fill(0); (L.haltung.falt || []).forEach((w, i) => FA[i] = w || 0); gl.uniform1fv(P.u("uFalt"), FA); gl.uniform1f(P.u("uZeit"), L.haltung.zeit || 0); gl.uniform1f(P.u("uAtem"), L.haltung.atem || 0); gl.bindVertexArray(Q.va); };
  return { id, art: A, laenge: A.laenge,
    zeichne(L) { const P = st < 2 ? E.klein : E.bild; gemein(P, L); licht(gl, P, L); gl.uniformMatrix4fv(P.u("uV"), false, L.V); gl.uniform1i(P.u("uMuster"), A.muster || 0); gl.uniform3fv(P.u("uFa"), FB); gl.uniform4fv(P.u("uSch"), A.schuppen || [0, 0, 0, 0]); gl.uniform4fv(P.u("uAug"), ag); gl.uniform3fv(P.u("uNas"), nas); gl.uniform3fv(P.u("uAu3"), au3); gl.uniform1f(P.u("uSaat"), saat); gl.uniform1f(P.u("uMaul"), A.maul ? A.maul[0] : 0); gl.uniform1f(P.u("uAlpha"), L.alpha ?? 1); gl.uniform3f(P.u("uMassV"), hypot(L.M[0], L.M[1], L.M[2]), 0, 0);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(true); gl.drawElements(gl.TRIANGLES, Q.nF, Q.typ, 0); if (Q.nZ) { gl.depthMask(false); gl.drawElements(gl.TRIANGLES, Q.nZ, Q.typ, Q.nF * Q.breite); gl.depthMask(true); } gl.disable(gl.BLEND); gl.bindVertexArray(null); },
    /* in eine Schattenkarte: L.V ist die Sicht der Sonne */ schatten(L) { const P = E.schat; gemein(P, L); gl.uniformMatrix4fv(P.u("uV"), false, L.V); gl.enable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.drawElements(gl.TRIANGLES, Q.nF + Q.nZ, Q.typ, 0); gl.bindVertexArray(null); },
    weg() { if (--Q.zahl) return; gl.deleteBuffer(Q.b1); gl.deleteBuffer(Q.b2); gl.deleteVertexArray(Q.va); delete E.gpu[id + st]; } };
}
return { ARTEN, neu, lade, netz, programm, licht, fischhaltung, haut, zug, K, M4, v, GEMEIN, hilf: { mi, kl, gl: gl_ } };
})();

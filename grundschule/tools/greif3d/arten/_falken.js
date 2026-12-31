/* Gemeinsames der Falken (turmfalke, wanderfalke, baumfalke), keine eigene Art. Aufbau wie arten/maeusebussard.js, die Art-Dateien geben nur Maße, Farben und Muster mit.
   Maße in Bauplan-cm (der Vogel ist 54 lang), Blick +x, oben +y, rechte Seite +z, Boden y = 0. Haltung und Umriss nach Seitenfotos sitzender Falken.
   Der Kopf ist in einem eigenen Maß gebaut ("Kopfmaß": Kopfmitte bei 6,2 / 33,4) und wird mit Faktor S.kopf an seinen Platz gesetzt: W(lokal) = Welt, L(Welt) = lokal. */
"use strict";
const { klemm, mi, auf, V, kurve, tafel: linear, rausch } = require("../rechnen.js"), B = require("../bau.js"), { kugel, kegel, weich, wuerfel } = B;
require("../../../js/greif3d.js");
module.exports = (S, kleid) => {
const BR = S.breit, KK = S.kopf, KM = S.kopfmitte || [8.5, 22.2], KB = S.kopfbreit || 1;
const W = l => [KM[0] + KK * (l[0] - 6.2), KM[1] + KK * (l[1] - 33.4), KK * l[2]], L = p => [6.2 + (p[0] - KM[0]) / KK, 33.4 + (p[1] - KM[1]) / KK, p[2] / KK];

/* ==================== 1. Körper ==================== */
const ACHSE = [[-9.5, 2.2, 1.2, 1.8, 1.7], [-7.2, 4.0, 2.4, 3.1, 2.8], [-4.4, 6.0, 3.8, 4.4, 3.9], [-1.5, 8.4, 5.2, 5.6, 5.0], [1.4, 11.2, 6.0, 6.2, 5.6], [3.9, 14.2, 5.8, 6.2, 5.6], [5.7, 17.0, 4.8, 5.2, 4.8], [7.0, 19.4, 3.7, 3.9, 3.9], [KM[0] - .7, KM[1] - 1.0, 3.0, 3.1, 3.2]].map((a, i) => [a[0], a[1], a[2] * mi(1, BR, i < 8 ? 1 : .5), a[3] * mi(1, BR, i < 8 ? 1 : .5), a[4] * BR * (S.seitlich || 1)]);
const SK = { HUEFTE: [-1.2, 7.6], KNIE: [.3, 6.0, 3.3], FERSE: [-2.9, 3.4, 2.8], FUSS: [-.4, .55, 2.5], HALS_A: [3.9, 14.2], HALS_TA: [.58, .815], HALS_H: [KM[0] - .9, KM[1] - 1.4], HALS_TH: [.34, .94], SCHWANZ: [-8.4, 3.2], KIEFER: W([6.7, 32.2, 0]).slice(0, 2), SCHNABEL: W([10.7, 31.2, 0]).slice(0, 2), ACHSE: ACHSE.map(a => a.slice(0, 2)) };
const { lage, rumpf } = B.achse(ACHSE);
/* unter dem Auge zum Schnabel hin schmal (Kopfmaß) */
const schmal = l => [l[0], l[1], l[2] * (1 + .75 * auf(7.0, 9.0, l[0]) * auf(33.0, 31.9, l[1]) * auf(27.4, 30.6, l[1]))];
/* Kopf: runder Schädel, volle Wangen, steile Stirn, kurzer Schnabelansatz */
function kopf0(p) { const q = [p[0], p[1], Math.abs(p[2])], b = KB;
  let d = kugel(p, [6.2, 33.45, 0], [3.7, 3.1, 3.3 * b], -.04); d = weich(d, kugel(p, [6.1, 32.0, 0], [3.3, 2.75, 3.55 * b], -.1), 1.2); d = weich(d, kugel(p, [7.95, 33.3, 0], [2.05, 2.1, 1.85 * b], -.3), 1.0);
  d = weich(d, kegel(p, [8.3, 32.6, 0], [9.45, 32.6, 0], 1.25, .72)[0], .7); d = weich(d, kegel(q, [8.9, 34.3, 1.15 * b], [6.8, 34.75, 2.3 * b], .34, .4)[0], .6);
  d = -weich(-d, kugel(q, [8.35, 33.55, 3.3 * b], [1.8, 1.15, 1.35], 0), .7); return d; }
const kopf = p => KK * kopf0(schmal(L(p)));
const kopfW = p => { const l = schmal(L(p)); return KK * kopf0(l); };
const bein = (p, s) => kegel(p, [SK.KNIE[0] - .9, SK.KNIE[1] + .5, SK.KNIE[2] * s * .92 * BR], [SK.FERSE[0] - .2, SK.FERSE[1] + .1, SK.FERSE[2] * s], 2.3 * BR, 1.1);
const genau = p => { let d = rumpf(p); if (p[1] > 16) d = weich(d, kopf(p), 1.4); if (p[1] < 11) for (const s of [1, -1]) d = weich(d, bein(p, s)[0], 1.3); return d; };
const KISTE = [[-13, 16], [-1.5, 29], [-9.5, 9.5]], { feld, normal } = B.feld(genau, KISTE);
const bogen = B.bogen(SK);
/* Mundspalt im Kopfmaß: vom Zahn am Schnabel zum Winkel unter dem vorderen Augenrand */
const WK = 8.8, SPALT = [[10.6, 31.45], [10.25, 31.74], [9.5, 31.93], [9.0, 31.96], [WK, 31.92], [6.8, 31.7]];
const spaltL = x => { if (x >= SPALT[0][0]) return SPALT[0][1]; for (let i = 1; i < SPALT.length; i++) if (x >= SPALT[i][0]) { const a = SPALT[i], b = SPALT[i - 1]; return mi(a[1], b[1], (x - a[0]) / (b[0] - a[0])); } return SPALT[SPALT.length - 1][1]; };
const WINKEL = W([WK, 0, 0])[0], spalt = x => W([0, spaltL(6.2 + (x - KM[0]) / KK), 0])[1];
const WEICH = .8, kiefer = (x, unten, dy = 0) => { const g = auf(6.9, WK, x), t = klemm((x - WK) / WEICH), r = .5 * Math.sqrt(1 - (1 - t) ** 2), n = auf(1.0, 0, dy); return unten ? g * mi(1, .5 + r, n) : g * (.5 - r) * n; };
function knochen(p, seite) {
  if (p[1] < 9.2 && p[0] > -6.5) { const s = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, s); if (d < .4 && (t > .25 || rumpf(p) > .2)) return [0, s > 0 ? 8 : 9, auf(.05, .6, t)]; }
  if (p[1] < SK.HALS_A[1] - 3 || p[0] < -3) return p[0] < SK.SCHWANZ[0] + 1 ? [0, 10, auf(SK.SCHWANZ[0] + 1, SK.SCHWANZ[0] - 1, p[0])] : [0, 0, 0];
  let b = 0, d = 1e9; for (let i = -12; i <= 60; i++) { const t = i / 48, c = t < 0 ? V.p([...SK.HALS_A, 0], [...SK.HALS_TA, 0], t * 6) : t > 1 ? V.p([...SK.HALS_H, 0], [...SK.HALS_TH, 0], (t - 1) * 5) : bogen(t), e = Math.hypot(p[0] - c[0], p[1] - c[1]); if (e < d) { d = e; b = t; } }
  const l = L(p), starr = auf(1.4, .5, kopf(p)) * auf(28.2, 31.4, l[1] + .7 * (l[0] - 6)); b = Math.max(klemm(b) * .92, starr); const k = klemm(b) * 6, i = Math.min(5, Math.floor(k));
  if (k > 5.9 && l[0] > 6.6) { const dy = l[1] - spaltL(l[0]), u = seite === undefined ? dy < 0 : seite < 0; return [6, 7, kiefer(l[0], u, Math.abs(dy)) * auf(5.9, 6, k) * auf(28.8, 30.2, l[1] + .4 * (l[0] - 8))]; }
  return [i, i + 1, k - i];
}
const K = { SK, WINKEL, spalt, kiefer, feld, normal, rumpf, kopf, bein, lage, knochen, bogen, KISTE };

/* ==================== 2. Kopf: Auge, Schnabel, Mund, Lidring (alles im Kopfmaß, gitter setzt um) ==================== */
const GELB = S.wachs || [240, 192, 34], HORN = S.horn || [112, 124, 140], SPITZ = [26, 27, 32];
function auge(feld, normal) { const [x, y] = W([7.85, 33.75, 0]); let z = 6; while (feld([x, y, z]) > 0 && z > 0) z -= .01; const n = normal([x, y, z]), N = V.e([n[0] * .62 + .36, n[1] * .35 - .02, n[2]]), r = S.auge || 1.02; return { ort: [x, y, z + .12], n: N, m: V.p([x, y, z + .12], N, -.80 * r), r, iris: [40, 24, 15], pupille: .62 }; }
/* Oberschnabel: kurz und stark gebogen, Zahn an der Schneide. FIRST und KANTE von der Seite, BREIT halbe Breite */
const FIRST = [[9.15, 33.25], [9.75, 33.38], [10.3, 33.2], [10.72, 32.8], [10.98, 32.2], [10.99, 31.62], [10.8, 31.1]], KANTE = [[9.1, 31.98], [9.65, 31.9], [10.05, 31.8], [10.3, 31.45], [10.45, 31.55], [10.66, 31.4], [10.76, 31.1]], BREIT = [[.78], [.72], [.60], [.47], [.34], [.19], [.025]];
const UNTEN_O = [[9.0, 31.96], [9.55, 31.86], [10.0, 31.72], [10.3, 31.55]], UNTEN_U = [[9.0, 31.3], [9.55, 31.2], [10.0, 31.2], [10.3, 31.4]], UNTEN_B = [[.60], [.50], [.34], [.10]];
const bei = (T, x) => { if (x <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (x <= T[i][0]) return mi(T[i - 1][1], T[i][1], (x - T[i - 1][0]) / Math.max(1e-6, T[i][0] - T[i - 1][0])); return T[T.length - 1][1]; };
const obB = x => bei(KANTE.map((k, i) => [k[0], BREIT[i][0]]).slice(0, 4), x), unB = x => bei(UNTEN_O.map((k, i) => [k[0], UNTEN_B[i][0]]), x);
function schnabel(feld, normal) {
  const M = { P: [], N: [], C: [], K: [], D: [] }, G = B.gitter(M);
  const gitter = (P, w, farbe, kn, zu) => G(P.map(W), w, (p, i) => farbe(P[i], i), kn, i => W(zu(i)));
  { const P = [], w = 33, H = 56, m = []; for (let i = 0; i < H; i++) { const u = i / (H - 1) * 6, f = kurve(FIRST, u), k = kurve(KANTE, u), b = kurve(BREIT, u)[0]; for (let j = 0; j < w; j++) { const a = Math.PI * j / (w - 1), s = Math.sin(a), c = Math.cos(a), e = Math.pow(s, .8), z = b * Math.sign(c) * Math.pow(Math.abs(c), .72), hoch = 1 + .06 * auf(2.4, 1.8, u) * auf(0, .6, u); P.push([mi(k[0], f[0], e), mi(k[1], f[1], e * hoch), z * hoch]); m.push([mi(k[0], f[0], .3), mi(k[1], f[1], .3), 0]); } }
    gitter(P, w, (p, i) => { const u = Math.floor(i / w) / (H - 1) * 6, j = i % w, a = Math.PI * j / (w - 1), g = 2.0 + .8 * Math.sin(a) ** .7; let c = V.mi(HORN, SPITZ, auf(2.9, 4.6, u)); return V.mi(GELB, c, auf(g - .18, g + .18, u)); }, 6, i => m[i]); }
  /* rundes Nasenloch in der gelben Wachshaut, mit dem kleinen Zapfen der Falken */
  for (const s of [1, -1]) { let k = 0, e = 9; const ziel = W([10.2, 32.72, 0]); M.P.forEach((p, i) => { const d = p[2] * s < .2 ? 9 : Math.hypot(p[0] - ziel[0], p[1] - ziel[1]); if (d < e) { e = d; k = i; } }); const o = M.P[k], n = M.N[k], X = V.e(V.p([1, 0, 0], n, -V.k([1, 0, 0], n))), Y = V.x(n, X), P = [], w = 15; for (let i = 0; i < 5; i++) for (let j = 0; j < w; j++) { const a = 2 * Math.PI * j / (w - 1), q = i / 4; P.push(V.p(V.p(V.p(o, X, .19 * KK * q * Math.cos(a)), Y, .18 * KK * q * Math.sin(a)), n, .06 - .07 * q * q)); } G(P, w, (p, i) => { const q = Math.floor(i / w) / 4; return q < .3 ? [150, 120, 60] : q < .8 ? [46, 32, 14] : [176, 134, 30]; }, 6, () => V.p(o, n, -1)); }
  { const P = [], w = 15, H = 14, m = []; for (let i = 0; i < H; i++) { const u = i / (H - 1) * 3, o = kurve(UNTEN_O, u), k = kurve(UNTEN_U, u), b = kurve(UNTEN_B, u)[0]; for (let j = 0; j < w; j++) { const a = Math.PI * j / (w - 1), e = Math.pow(Math.sin(a), .75); P.push([mi(o[0], k[0], e), mi(o[1], k[1], e), b * Math.cos(a)]); m.push([o[0], o[1], 0]); } } gitter(P, w, p => V.mi(V.m(GELB, .95), HORN, auf(9.6, 10.0, p[0])), 7, i => m[i]); }
  const VORN = 9.85, lippe = (x, unten) => { let z = 4.5; const y = spaltL(x); while (feld(W([x, y, z])) > 0 && z > .2) z -= .01; return mi(z, unten ? unB(x) : obB(x), auf(8.6, 9.3, x)); };
  for (const s of [1, -1]) { const H = 41, w = 11, P = [], m = [], kn = []; for (let i = 0; i < H; i++) { const e = i / (H - 1) * 2 - 1, u = e > 0, t = Math.abs(e), x = WK + (VORN - WK) * t ** 1.4, an = Math.PI / 2 * (1 + Math.sign(e) * auf(0, .9, x - WK)), y = spaltL(x), z = lippe(x, u), nn = V.e(V.mi(normal(W([x, y, z])), [0, 0, 1], auf(8.8, 9.3, x))), r = mi(.075, u ? .07 : .06, auf(0, .7, t)) * Math.sqrt(Math.max(.004, 1 - t ** 6)), auss = [Math.cos(an) * .12 - Math.sin(an), Math.cos(an), 0], A = V.e(V.p(auss, nn, -V.k(auss, nn))), c = V.p(V.p([x, y, z], nn, .05 * (1 - .6 * auf(8.8, 9.4, x))), A, r * .7);
      for (let j = 0; j < w; j++) { const a = 2 * Math.PI * j / (w - 1), p = V.p(V.p(c, A, r * Math.cos(a)), nn, r * .8 * Math.sin(a)); P.push([p[0], p[1], s * p[2]]); m.push([c[0], c[1], s * c[2]]); kn.push(6 + kiefer(x, u)); } } gitter(P, w, (p, i) => { const e = Math.abs(Math.floor(i / w) / (H - 1) * 2 - 1); return V.mi([120, 92, 62], [232, 188, 50], auf(.25, .75, e)); }, kn, i => m[i]); }
  for (const u of [false, true]) { const H = 26, w = 13, P = [], m = [], kn = [], hinten = 6.8, vorn = u ? 10.3 : 10.55; for (let i = 0; i < H; i++) { const x = mi(hinten, vorn, i / (H - 1)), y = x > 9.6 ? bei(u ? UNTEN_O : KANTE, x) : spaltL(x), z = x < WK ? lippe(WK, u) * Math.sqrt(klemm((x - hinten) / (WK - hinten))) : x > VORN ? (u ? unB(x) : obB(x)) * .94 : lippe(x, u) * .985;
      for (let j = 0; j < w; j++) { const q = j / (w - 1) * 2 - 1, wo = .28 * (1 - q * q) * auf(hinten, 8.1, x) * (u ? mi(1, .12, auf(8.3, 9.2, x)) : 1) * auf(vorn, 9.5, x); P.push([x, y + (u ? -.8 * wo : wo), z * q]); m.push([x, y + (u ? -3 : 3), 0]); { const xi = x - .8 * (1 - q * q); kn.push(6 + (xi < WK ? .5 : kiefer(xi, u))); } } }
    gitter(P, w, p => V.mi([66, 34, 30], u ? [168, 94, 86] : [150, 84, 74], auf(8.2, 10.0, p[0])), kn, i => [P[i][0], P[i][1] + (u ? -6 : 6) - (u ? -3 : 3), 0]); }
  /* Zunge */ { const H = 12, w = 9, P = [], m = []; for (let i = 0; i < H; i++) { const t = i / (H - 1), x = mi(8.4, 9.9, t), b = .25 * Math.sqrt(Math.max(0, 1 - t ** 5)) + .01, y = spaltL(x) - .12 * (1 - t) - .03; for (let j = 0; j < w; j++) { const a = Math.PI * j / (w - 1); P.push([x, y + .1 * Math.sin(a) - .03 * Math.sin(a) ** 6, b * Math.cos(a)]); m.push([x, y - .5, 0]); } } gitter(P, w, p => V.mi([120, 56, 52], [212, 132, 122], auf(8.4, 9.4, p[0])), 7, i => m[i]); }
  /* Lider mit breitem gelbem Augenring der Falken */
  const A = auge(feld, normal), f0 = A.r / 1.06; for (const s of [1, -1]) { const n = [A.n[0], A.n[1], s * A.n[2]], X = V.e(V.x([0, 1, 0], n)), Y = V.x(n, X), vs = Math.sign(X[0]), w = 12, H = 57, P = [], m = [], f = []; for (let i = 0; i < H; i++) { const a = 2 * Math.PI * i / (H - 1), si = Math.sin(a), co = Math.cos(a), o1 = auf(-.05, .6, si), d = V.m(V.p(V.m(X, co * .78), Y, si * mi(.74, .62, auf(-.2, .4, si)) - co * vs * .05), f0), rho = V.l(d), h = Math.sqrt(Math.max(.01, A.r ** 2 - rho ** 2)), c = [A.m[0], A.m[1], s * A.m[2]], e = V.e(d); for (let j = 0; j < w; j++) { const t = j / (w - 1), br = mi(.34, .27, o1) * f0, k = klemm(t / .5), aus = t < .55 ? br * k / 1.1 : br * (1 + (t - .55) * 2.2), hoch = Math.max(h - .06, t < .1 ? 0 : .80 * A.r - .07) + .11 * Math.sin(Math.PI * .5 * Math.min(1, k * 1.6)); let p = V.p(V.p(c, e, rho + aus), n, hoch); if (t > .6) { let g = [p[0], p[1], Math.abs(p[2])]; for (let q = 0; q < 3; q++) g = V.p(g, normal(g), -feld(g) + .05); g[2] *= s; p = V.mi(p, g, auf(.7, 1.0, t)); } if (t > .1 && t < .7) { const g = [p[0], p[1], Math.abs(p[2])], d = .03 - feld(g); if (d > 0) { const q = V.p(g, normal(g), d); q[2] *= s; p = q; } } P.push(p); m.push(c); const ring = S.ring || [238, 192, 40]; f.push(t > .72 ? V.mi(ring, [128, 100, 60], auf(.72, 1, t)) : t < .12 ? [40, 30, 20] : V.mi(ring, V.m(ring, .8), o1 * .6)); } } G(P, w, (p, i) => f[i], 6, i => m[i]); }
  return M;
}
const imSchnabel = l => { if (l[0] < 9.35) return false; return l[0] > 10.6 || l[1] < bei(FIRST.slice(0, 5), l[0]) - .02 && l[1] > 31.4 && Math.abs(l[2]) < obB(l[0]) + .02; };
const kahl = (p, A) => { const l = L(p); return Math.hypot(p[0] - A.ort[0], p[1] - A.ort[1], Math.abs(p[2]) - A.ort[2]) < A.r * .9 || imSchnabel(l) || l[0] > WK - .1 && Math.abs(l[1] - spaltL(l[0])) < .11; };

/* ==================== 3. Kleingefieder ==================== */
/* wo auf dem Vogel: u Lage auf der Achse (0 Schwanz, 8 Kopf), v 1 Rücken bis -1 Bauch, bein 0 bis 1 */
function wo(p, n) { const s = lage(p), x = p[0] - s.c[0], y = p[1] - s.c[1], b = x * s.n[0] + y * s.n[1], r = Math.hypot(b, p[2]) || 1, se = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, se), amBein = p[1] < 9 ? auf(.6, .1, d) * auf(-.4, .4, rumpf(p)) : 0, l = L(p); return { u: s.u, v: b / r, bein: amBein, t, kopf: auf(1.1, .2, kopf(p)) * auf(29.5, 31, l[1] + .3 * (l[0] - 6)), s, l }; }
const SCHN = W([9.8, 32.7, 0]);
const laenge = (p, n, A) => { const w = wo(p, n), l = w.l, schn = Math.hypot(p[0] - SCHN[0], p[1] - SCHN[1], p[2]); let Le = linear([[0, 2.9], [1.5, 2.9], [3, 2.6], [4.5, 2.4], [5.5, 2.15], [6.4, 1.75], [7.2, 1.35], [8, 1.15]], w.u); Le = mi(Le, linear([[0, .34], [1.6, .46], [3, .72], [4.4, 1.0], [8, 1.45]], schn), w.kopf); Le = mi(Le, mi(2.6, 1.9, w.t), w.bein); Le *= 1 + .25 * auf(.5, 1.3, spaltL(l[0]) - l[1]) * auf(30, 30.8, l[1]) * auf(7.0, 8.0, l[0]); Le = mi(Le, Math.min(Le, .5), auf(8.1, 8.9, l[0]) * auf(.1, .4, spaltL(l[0]) - l[1]) * auf(27.5, 28.5, l[1])); const a = Math.hypot(p[0] - A.ort[0], p[1] - A.ort[1], Math.abs(p[2]) - A.ort[2]); return mi(Math.min(Le, .36), Le, auf(1, 2.1, a)); };
const abstand = p => p[1] < 6 && p[0] > -6 && bein(p, p[2] < 0 ? -1 : 1)[0] < .4 ? .21 : mi(.262, .162, auf(30, 32, L(p)[1]));
function strich(p, n, A) {
  const w = wo(p, n), s = w.s, l = w.l; let d = V.m(s.t, -1); if (w.kopf > 0) { const q = W([10.6, 32.7, 0]), x = V.e([p[0] - q[0], p[1] - q[1], p[2]]); d = V.e(V.mi(d, V.p(x, [-.1, -.25, 0]), w.kopf)); }
  if (w.v < 0 && w.u > 1.5) d = V.p(d, [0, -.25, 0]); if (w.bein > 0) { const se = Math.sign(p[2] || 1); d = V.mi(d, V.e(V.p([SK.FERSE[0], SK.FERSE[1], SK.FERSE[2] * se], [SK.KNIE[0], SK.KNIE[1], SK.KNIE[2] * se], -1)), w.bein); d = V.p(d, [-.1, -.7, 0], w.bein * auf(.1, .8, w.t)); }
  const e = [p[0] - A.ort[0], p[1] - A.ort[1], p[2] - Math.sign(p[2] || 1) * A.ort[2]], le = V.l(e); d = V.p(V.e(d), V.e(e), .8 * auf(2.0, .9, le) * auf(.75, .1, e[1] / le)); d = V.e(V.p(d, n, -V.k(d, n)));
  const dy = l[1] - spaltL(l[0]); if (l[0] > WK - .5 && l[0] < 9.8 && Math.abs(dy) < 1.0) { const weg = V.p([0, Math.sign(dy), 0], n, -n[1] * Math.sign(dy)), e2 = V.e(weg), hin = V.k(d, e2); if (hin < .12) d = V.p(d, e2, (.12 - hin) * auf(1.0, .35, Math.abs(dy))); }
  return V.e(d);
}
function farbe(p, n, A, zz) {
  const w = wo(p, n), r = rausch(p[0] * .8 + 9, p[1] * .8, p[2] * .8 + 40), z = zz(), el = [(p[0] - A.ort[0]) / KK, (p[1] - A.ort[1]) / KK];
  if (w.kopf > .5) return S.kopffarbe({ x: el[0], y: el[1], z, r, l: w.l, q: Math.abs(p[2]) / KK, zz });
  const nk = auf(SK.HALS_A[1] + 1.5, SK.HALS_A[1] + 6, p[1]) * auf(-.35, .25, w.v); if (nk > 0 && rausch(p[0] * 4 + 5, p[1] * 4, p[2] * 4) < nk * 1.2 - .1) return { ...S.kopffarbe({ x: el[0], y: el[1], z, r, l: w.l, q: Math.abs(p[2]) / KK, zz }), breit: .36, franse: .7, kehle: 0 };
  if (w.bein > .35) return S.hose({ z, r, t: w.t });
  if (w.v < -.25 && w.u < 1.7) return S.steiss({ z, r });
  if (w.v > .30 - .12 * auf(5, 7, w.u)) return S.ruecken({ u: w.u, v: w.v, z, r, zz });
  return S.unten({ p, L: laenge(p, n, A), u: w.u, v: w.v, z, r, zz, h: w.u + (r - .5) * 1.1 - .35 * w.v, mitte: auf(.2, -.55, w.v) });
}
/* Schulterfedern über dem Flügel (Bürzel und Schwanzansatz) und Unterschwanzdecken */
function reihen(feld, normal) {
  const R = [], T = V.e([-.79, -.615, 0]), O = [-T[1], T[0], 0], haft = p => { for (let i = 0; i < 6; i++) p = V.p(p, normal(p), -feld(p) * .8); return p; };
  const lege = (x, y, z, Le, unten, spreiz, f) => { let p = [x, y, z]; if (unten === false) p = haft(p); else for (let i = 0; i < 8; i++) p = V.p(p, V.e([0, 1, 2].map(k => rumpf(p.map((x, j) => x + (j === k ? .1 : 0))) - rumpf(p.map((x, j) => x - (j === k ? .1 : 0))))), -rumpf(p) * .8); const n0 = V.e(V.p(V.m(O, unten === false ? -1 : 1), [0, 0, z * .28])), d = V.e(V.p(V.p(T, O, unten || 0), [0, 0, z * spreiz])), n = V.e(V.p(n0, d, -V.k(n0, d))); R.push([p, { d, n, L: Le, fall: 0, f }]); };
  let k = 0; const z1 = () => (++k * .6180339) % 1;
  for (let r = 0; r < 7; r++) for (let i = 0; i < 7; i++) { const z = (i - 3.25 + (r % 2) * .5) * .55; lege(-9.2 + r * .66, .4 - r * .05, z * .74 * BR, 7.0 - r * .28, Math.min(r * .06, .24), .05, S.steiss({ z: z1(), r: z1() })); }
  for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) { const z = (i - 3 + (r % 2) * .5) * .52; lege(-9.0 + r * .88, 4.9 + r * .95, z * BR, 4.6 - r * .4, false, .06, S.buerzel({ z: z1() })); }
  return R;
}

/* ==================== 4. Flügel und Schwanz ==================== */
const ACHSE0 = [4.3, 14.6], AD = [-.79, -.613], AN = [-.613, .79], FZ = S.flz || 1;
const HM = [[-4, .1], [2, -.25], [8, -.45], [14, -.25], [19, .1], [24, .2], [32, -.7], [40, -1.8]], HH = [[-5, 2.0], [-3, 3.0], [-1, 3.9], [1, 4.5], [3, 5.0], [6, 5.25], [9, 5.3], [14, 4.8], [20, 3.7], [26, 2.7], [32, 2.0], [40, 1.6]].map(a => [a[0], a[1] * BR]), HB = [[-5, 2.1], [-3.5, 2.9], [-2, 3.9], [0, 5.2], [2, 5.9], [5, 6.2], [9, 6.0], [14, 5.2], [19, 4.1], [24, 3.2], [30, 2.4], [40, 1.8]].map(a => [a[0], a[1] * BR]);
const { quer } = Greif3d.huellen({ ACHSE0, AD, AN, HM, HH, HB }), tafel = Greif3d.tafel;
const HANDG = [-2.4, 19], SPITZE = [.4, 26.5], PLF = S.hand || 1, TF = S.tief || 1;
const FEDERN = (() => {
  const F = [], neu = (g, i, f, z, o, Be, extra = {}) => F.push({ g, i, f, z, o, B: Be, ...extra });
  const arm = f => { const T = [[-.6, 19.1], [1.4, 14.4], [3.0, 9.3], [3.6, 5], [3.4, .8]], u = f * 4, i = Math.min(3, Math.floor(u)), t = u - i; return [mi(T[i][0], T[i + 1][0], t), mi(T[i][1], T[i + 1][1], t)]; }, vorn = Y => Y < 19 ? mi(-1.6, -3.0, auf(0, 12, Y)) : mi(-3.0, -.2, (Y - 19) / 9);
  /* spitze Hand: die zweite Schwinge von außen ist die längste, keine Finger */
  const PL = [13.8, 14.2, 15.2, 17, 19.6, 22.8, 26.4, 30.4, 33.8, 28.5], PW = [8, 16, 24, 32, 40, 48, 55, 61, 66, 72];
  for (let i = 0; i < 10; i++) { const f = i / 9, zt = [22.5, 24.6, 26.8, 29, 31.2, 33.4, 35.3, 36.6, 37.4, 35.0][i] * FZ; neu(0, i, f, { a: [mi(9, 6, f), mi(-1.9, -3.4, f)], b: [zt, quer(zt, mi(.85, .25, f))], h: .02 + .02 * f }, { p: [mi(HANDG[0] + 1.0, SPITZE[0], f), mi(HANDG[1] + .9, SPITZE[1], Math.pow(f, .85))], w: PW[i], L: PL[i] * PLF, h: -.035 * i }, [1.7, 1.8, 1.9, 2.0, 2.15, 2.2, 2.15, 1.95, 1.6, 1.15][i], { finger: 0, weit: 1.45 }); }
  const NA = 13; for (let i = 0; i < NA; i++) { const f = i / (NA - 1), s = auf(.62, 1, f), zt = mi(21.5, 27.8, auf(0, .62, f)) * FZ - 5.0 * s + .3 * wuerfel(i, 1); neu(i > 9 ? 6 : 1, i, f, { a: [mi(5, 9.5, f), quer(8, mi(-.52, .85, f) + .2 * auf(.7, 1, f))], b: [zt, quer(zt, mi(-.72, 1.1, Math.pow(f, .9)) + .28 * auf(.72, 1, f))], h: .14 + .011 * i }, { p: arm(f), w: mi(9, -6, f), L: (mi(14.0, 14.6, f) - 4.6 * s + .6 * Math.sin(Math.PI * f)) * TF, h: .02 + .03 * i }, i > 9 ? 1.75 : 1.65); }
  for (let i = 0; i < 10; i++) { const f = i / 9; neu(2, i, f, { a: [mi(4.6, 3.4, f), mi(-2.6, -3.7, f)], b: [mi(14.5, 12.8, f) * FZ, mi(-2.7, -3.5, f)], h: .28 }, { p: [mi(HANDG[0] + .3, SPITZE[0] - .4, f), mi(HANDG[1] + .6, SPITZE[1] - .4, f)], w: mi(14, 78, Math.pow(f, 1.1)), L: mi(7.0, 6.6, f) * TF, h: .28 }, 1.05, { art: 1 }); }
  for (let i = 0; i < 3; i++) neu(5, i, i / 2, { a: [3.0, -2.8 - .1 * i], b: [10 - 1.7 * i, -3.3 - .1 * i], h: .34 + .05 * i }, { p: [-2.2, 19.6 + .3 * i], w: 60 + 7 * i, L: 6.2 - 1.1 * i, h: .4 + .06 * i }, .8);
  const reihe = (n, art, z0, z1, bo, L0, Be, vo, ho) => { for (let i = 0; i < n; i++) { const k = art * 17 + i, f = klemm((i + (art % 2) * .5) / (n - .5)), r = arm(f), x = mi(r[0], vorn(r[1]), vo), L1 = L0 * (1 + .08 * wuerfel(k, 2)), zt = (mi(z0, z1, f) + bo * Math.sin(Math.PI * f) + .36 * wuerfel(k, 3) + (art > 3 ? 1.3 * Math.pow(1 - f, 3) : 0)) * FZ, a = mi(-.60, .86, f) + .035 * wuerfel(k, 4); neu(2, i, f, { a: [zt - L1, quer(Math.max(1, zt - L1), a * .98)], b: [zt, quer(Math.max(1, zt), a)], h: .28 + .05 * (art - 2) }, { p: [x, mi(r[1], r[1] * 1.03, vo)], w: mi(10, -6, f) + 3 * wuerfel(k, 5), L: L0 * mi(1, .84, auf(.7, 1, f)) * (1 + .05 * wuerfel(k, 6)) * TF, h: ho + .012 * i }, Be * (1 + .12 * wuerfel(k, 7)), { art, weit: 1.9 - .06 * art }); } };
  reihe(11, 2, 15.4, 20.4, .6, 8.2, .86, .08, .46);
  reihe(9, 3, 12.0, 16.4, .7, 6.0, 1.0, .30, .60);
  reihe(8, 4, 9.4, 12.9, .65, 4.8, 1.02, .46, .66); reihe(8, 5, 7.1, 9.9, .55, 4.2, .98, .585, .61); reihe(8, 6, 5.1, 7.3, .45, 3.7, .92, .71, .56); reihe(8, 7, 3.5, 5.0, .4, 3.2, .87, .835, .51); reihe(8, 8, 2.0, 2.9, .3, 2.8, .82, .96, .46);
  for (let r = 0; r < 5; r++) for (let i = 0; i < 14; i++) { const f = i / 13, a = arm(f), x = mi(a[0], vorn(a[1]), [.05, .28, .48, .68, .88][r]); neu(3, i, f, { a: [mi(5, 9, f), mi(-2.6, 3.4, f)], b: [mi(10, 14, f), mi(-2.6, 3.4, f)], h: .06 }, { p: [x, a[1]], w: mi(10, -6, f), L: [6.6, 5, 4.2, 3.8, 3.1][r] * TF, h: -.24 - .07 * r }, 1.25 - .07 * r, { art: r, unter: 1 }); }
  for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) { const f = i / 9; neu(3, i, f, { a: [mi(5, 4, f), mi(-2.6, -3.5, f)], b: [mi(12, 10, f), -3.1], h: .05 }, { p: [mi(HANDG[0] + .3 - r * .6, SPITZE[0] - .3 - r * .2, f), mi(HANDG[1] + .5, SPITZE[1] - .3, f)], w: mi(14, 78, Math.pow(f, 1.1)), L: mi([6.6, 4.6, 3.0][r], [5.4, 3.7, 2.6][r], f) * TF, h: -.42 - .07 * r }, 1.1, { art: 5 + r, unter: 1 }); }
  return F;
})();
const SCHULTER = (() => { const Sc = []; for (let r = 0; r < 7; r++) for (let i = 0; i < 4; i++) { const k = r * 11 + i, f = (i + (r % 2) * .5) / 3.5, zt = [3.1, 5.2, 7.5, 9.9, 12.4, 15.1, 17.8][r] * FZ - f * [.2, .4, .65, 1.0, 1.5, 2.0, 2.4][r] + .45 * wuerfel(k, 11), Le = [4.0, 4.5, 5.0, 5.7, 6.5, 7.3, 8.0][r] * (1 + .06 * wuerfel(k, 12)), a = mi(1.50, .56, f) + .04 * wuerfel(k, 13); Sc.push({ a: [zt - Le, quer(Math.max(0, zt - Le), a + .03)], b: [zt, quer(Math.max(0, zt), a - .02)], h: [.42, .62, .72, .76, .76, .74, .7][r], B: [.9, 1.0, 1.1, 1.18, 1.25, 1.28, 1.25][r] * (1 + .08 * wuerfel(k, 14)), r, i }); } return Sc; })();
const BUERZEL = (() => { const Sc = [], Y = [[7, 5.2], [10, 4.9], [14, 4.2], [17, 3.0], [21, 1.8], [26, .35]], Z = [[7, 5.0], [12, 4.1], [15, 3.0], [19, 2.4], [26, 2.1]], C = [[7, 0], [16, .3], [26, -1.3]], pt = (u, a) => { const c = tafel(C, u), y = c + (tafel(Y, u) * BR - c) * Math.cos(a), z = tafel(Z, u) * BR * Math.sin(a); return [ACHSE0[0] + AD[0] * u + AN[0] * y, ACHSE0[1] + AD[1] * u + AN[1] * y, z]; }; [[15, 23.5, 5], [12, 20, 5], [9.4, 16, 4]].forEach(([u0, u1, n], r) => { for (let i = 0; i < n; i++) { const a = ((i + .5) / n * 2 - 1) * 1.05, e = u1 - 1.4 * a * a + .3 * wuerfel(i, r + 20); Sc.push({ P: [pt(u0, a), pt((u0 + e) / 2, a * .97), pt(e, a * .9)], w: [[.4, 1, 1], [0, .4, .9], [0, 0, .35]][r], a, r, i, B: 1.4 }); } }); return Sc; })();
/* Schwanz: lang und schmal, leicht gerundet (äußere Federn kürzer) */
const SL = S.schwanz, SCHWANZ = { richtung: [-.79, -.613, 0], oben: [-.613, .79, 0], federn: [...Array(12)].map((_, i) => { const s = i % 2 ? 1 : -1, k = Math.floor(i / 2), f = (k + .5) / 6; return { s, k, w: [s * f * 3.0, s * f * (S.faecher || 48)], z: s * f * 1.05, dach: [s * f * .9, s * f * .12], hoch: [.4 - k * .08 - f * f * .7 - (s > 0 ? .04 : 0), .4 - k * .08 - (s > 0 ? .04 : 0)], L: SL - (S.stufe ?? .17) * k * k, B: 1.45, bi: -.025, zz: (i * .37 + .2) % 1, sw: .010 }; }) };

/* ==================== 6. Beine, Rumpfform im Flug, Verhalten ==================== */
const bf = S.fuss || 1;
const BEIN = { farbe: S.beinfarbe || [232, 176, 40], kralle: [22, 20, 24], knie: .42, lauf: [.42 * bf, .08, .12], sohle: .32,
  zehen: [[.55, 2.2 * bf], [0, 2.9 * bf], [-.6, 2.2 * bf]], zehR: [.36 * bf, .24 * bf, .06], hinten: [1.5 * bf, 1.4 * bf], krallen: [1.1 * bf, 1.2 * bf, 1.3 * bf], krallR: [.2 * bf, .015], befiedert: null };
const FORM = { schmal: [[.94, .86, .86], [.88, .74, .82], [.84, .68, .80], [.80, .68, .80], [.80, .72, .82], [.82, .76, .82], [.88, .82, .82], [.95, .92, .86], [1, 1, .96]], beuge: [0, 0, 0, .06, .20, .40, .50, .40, 0], knieFlug: [2.6, 2.4, .42], laufFlug: .38 };
/* Falken: schnelle, flache Schläge, Flügel fast eben; Kopfwippen beim Peilen, ruft in rascher Folge "kikiki" */
const VH = {
  schlag: 4.6, schlagAbflug: 5.4, schlagRuettel: 6.2, bremsschlag: 6, nick: -.83, V: 900, V2: 820, R: 1100,
  flug: { hub: [.05, .08, .24], amp: [.46, .60, .42], hand: .08, dreh: [.02, .22], pfeil: [.24, .16], last: [.11, .06], faecher: [.30, .12, .9], bob: .6, kopf: [2.2, -1.2, -.08] },
  flugfuss: [[-8.4, -.5, 1.3], [6.2, -6.6, 2.5]], beinMax: 8.6, bein: { rast: [1.2, 5.6, .8, .95, .55], streck: [-6.8, 2.4, -.9, .55, 1.15] },
  rufen: { offen: .34, takt: 1.2, n: 3, kehle: .12, kn: .06 },
  putz: { brust: { kd: .25, kn: -1.7, kr: .10, hv: 1.8, hh: -2.3, hs: .4, plust: .28, nick: .05 }, schulter: { kd: 1.75, kn: -.8, kr: .10, hv: -1.2, hh: -1.4, hs: 1.7, plust: .15, nick: .03 }, ruecken: { kd: 2.65, kn: -.55, kr: 0, hv: -2.0, hh: -1.0, hs: 1.1, plust: .2, nick: 0 }, fluegel: { kd: 1.68, kn: -.95, kr: .26, hv: -1.1, hh: -2.0, hs: 2.4, plust: .15, nick: 0, roll: .03, fl: .38 } },
  ...(S.vh || {})
};
const haken = {
  /* Wippen: der Kopf schnellt hoch und nieder, um die Entfernung zu schätzen. Rufen: viele kurze Rufe in Folge */
  taten: function (w) { return {
    wippen: { g: 2.5, d: function () { return 3.2; }, los: function () { w.blick.kd = w.zw(-.5, .5); w.blick.kn = -.12; w.blick.kr = 0; }, tu: function (t) { const e = w.puls(t, .2, .5, 2.2, 2.8), s = Math.sin(t * 2 * Math.PI * 1.9); w.naechst = w.T + .8; w.Z.ky = 1.2 * e * s; w.Z.kx = .5 * e * Math.max(0, s); w.Z.kn = w.blick.kn - .1 * e * s; w.Z.nick = -.05 * e * Math.max(0, -s); } },
    rufen: { g: 1.1, d: function () { return .5 + this.n * .2 + .5; }, los: function () { this.n = 4 + Math.floor(w.zz() * 7); w.blick.kd = w.zw(-.6, .6); w.blick.kn = .06; w.blick.kr = 0; }, tu: function (t) { const x = (t - .35) / .2, i = Math.floor(x), f = x - i, an = w.puls(t, .1, .35, .35 + this.n * .2, .6 + this.n * .2), e = t > .35 && i < this.n ? w.puls(f, 0, .3, .5, .95) : 0; w.naechst = w.T + .8; w.Z.schnabel = an * (.13 + .2 * e); w.Z.kehle = .12 * e; w.Z.kx = .7 * an; w.Z.kn = w.blick.kn + .05 * an; w.Z.nick = -.06 * an; w.Z.plust = .1 * an; w.Z.schwanz = -.06 * e; } }
  }; }
};

const FLUG = { flug: 1, nick: -.83, schlank: 1, fl: 1, fr: 1, al: .10, ar: .10, hl: .06, hr: .06, pl: .12, pr: .12, last: .06, faecher: .4, hv: 2.2, hh: -1.2, fuss: [[-9.4, 7, 1.3, 0, .8, 2.6], [-9.4, 7, -1.3, 0, .8, 2.6]], bodenlos: true };
const WT = S.spann || 61, FLUGBILDER = { unten: [90, -78, [-2, 10, 0], WT * .98, FLUG], oben: [90, 78, [-2, 10, 0], WT * .98, FLUG], flug: [35, -16, [-2, 10, 0], WT * .98, FLUG], flugs: [0, 4, [-5, 10, 0], 26, FLUG], flugv: [90, 2, [0, 12, 0], WT * .98, FLUG], foben: [85, 50, [2, 11, 0], 24, FLUG] };
const KV = W([7.2, 32.6, 0]), SV = [-7, 9.5, 0];
return {
  saat: 20261231 + (S.saat || 0),
  app: { bau: "greif", box: [[-10 - .78 * SL, 16], [1 - .66 * SL, 28.5]], mitte: [0, 12, 0], stand: [-.4, 0, 2.5], spann: S.spann, schwanz: SL, wesen: { gleiten: S.gleiten ?? .35, gewichte: S.gewichte || {} } },
  K, auge, schnabel, kahl, GF: { laenge, abstand, strich, farbe, reihen },
  haut: { h: .34, tief: p => -.14 - .4 * auf(9, 13, p[1]) * auf(21, 18.5, p[1]) },
  mund: { yMin: W([0, 29.2, 0])[1], innen: (x, y) => { const l = L([x, y, 0]); return l[0] >= 9.55 && l[1] <= 32.6 && l[1] >= 30; }, kehlAb: W([7, 0, 0])[0] },
  fl: { ACHSE0, AD, AN, HM, HH, HB, FEDERN, SCHULTER, BUERZEL, p: { schulter: [1.8, 2.7, 3.3 * BR], hand: HANDG, knick: [17, 20], hd: 19.3 } },
  sw: SCHWANZ, bein: BEIN, form: FORM, vh: VH, haken,
  schatten: { r: [32, 66], mitte: [[-7, 8], [0, 14]] }, kopfExtra: {},
  ansichten: { ...FLUGBILDER, seite: [0, 3, SV, 25, {}], links: [180, 3, SV, 25, {}], schraeg: [38, 6, [-5, 10, 0], 25, { kd: -.2 }], vorn: [90, 4, [0, 9, 0], 25, {}], hinten: [-90, 10, [-6, 9, 0], 25, {}], schulter: [-38, 12, [-7, 10, 0], 25, { kd: .9 }], brust: [50, 3, [2, 14, 0], 9, {}], beine: [35, 5, [-2, 5, 0], 8, {}],
    kopf: [0, 2, [KV[0], KV[1], 0], 5.6, {}], kopf3: [40, 3, [KV[0], KV[1], 0], 5.6, {}], kopfv: [82, 2, [KV[0], KV[1], 0], 5.6, {}], kopfo: [30, 45, [KV[0], KV[1], 0], 6.4, {}], kinn: [75, -40, [KV[0], KV[1], 0], 5.6, {}],
    fkopfs: [0, 0, [13, 11, 0], 8, { flug: 1, nick: -.83, schlank: 1, fl: 1, fr: 1, hv: 2.2, hh: -1.2, fuss: [[-9, 7, 1.3, 0, .8, 2.6], [-9, 7, -1.3, 0, .8, 2.6]], bodenlos: true }], brustputz: [40, 4, [3, 20, 0], 10, { kd: -.25, kn: -1.7, hv: 1.8, hh: -2.3, hs: .4, lid: .1 }], brustputzv: [75, 12, [3, 20, 0], 10, { kd: -.25, kn: -1.7, hv: 1.8, hh: -2.3, lid: .1 }] }
};
};

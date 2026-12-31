/* Bartgeier: nach dem Mäusebussard gebaut (node form.js bartgeier, siehe ../NEUES_MODELL.md). Liegt flacher als der Bussard, sehr lange schmale spitze Flügel,
   langer keilförmiger Schwanz, schwarze Maske mit Borstenbart, helles Auge im roten Ring, rostoranger Körper, befiederte Läufe. Maße in Bauplan-cm (der Vogel ist 54 lang). */
"use strict";
const { klemm, mi, auf, V, kurve, tafel: linear, rausch } = require("../rechnen.js"), B = require("../bau.js"), { kugel, kegel, weich } = B;
require("../../../js/greif3d.js"); /* Greif3d: Hüllentafeln wie im Browser */
module.exports = kleid => {
/* Der Kopf wird in den Maßen des Bussardkopfs gezeichnet ("b-Maße", Mitte 7.5|33) und dann an seinen Platz gesetzt: KL = Ort und Größe */
const KL = { x: 10.83, y: 30.28, s: .91 };
const kx = x => KL.x + KL.s * (x - 7.5), ky = y => KL.y + KL.s * (y - 33), kw = p => [kx(p[0]), ky(p[1]), KL.s * p[2]], bx = x => 7.5 + (x - KL.x) / KL.s, by = y => 33 + (y - KL.y) / KL.s, kb = p => [bx(p[0]), by(p[1]), p[2] / KL.s];

/* ==================== 1. Körper: Form als Abstandsfeld (unter 0 ist innen), Gelenke, Knochenbindung ==================== */
/* Maße vom Seitenfoto (27 Bildpunkte je cm, Vogel 54 cm). Achse vom Schwanzansatz bis zum Hinterkopf: [x, y, Halbmesser oben (Rücken), unten (Bauch), seitlich]. Immer 9 Punkte */
const ACHSE = [[-11.0, 14.2, 1.6, 2.4, 2.2], [-8, 15.1, 2.9, 3.8, 3.7], [-4.6, 16.2, 4.3, 5.3, 5.0], [-.6, 17.1, 5.5, 6.5, 6.1], [3.6, 18.5, 5.7, 7.4, 6.8], [7.0, 20.6, 4.8, 7.0, 6.3], [8.8, 23.8, 3.5, 4.9, 4.4], [9.4, 27.0, 2.9, 3.6, 3.3], [9.9, 29.4, 2.5, 2.9, 2.7]];
/* Gelenke. HALS: Hals von A (Rumpf) bis H (Schädel), in js/greif3d.js als Bogen nachgerechnet */
const SK = { HUEFTE: [-1.6, 16.2], KNIE: [.6, 13.8, 4.8], FERSE: [-2.6, 6.8, 4.1], FUSS: [1.2, .75, 3.9], HALS_A: [6.4, 20.6], HALS_TA: [.55, .835], HALS_H: [10.0, 29.6], HALS_TH: [.28, .96], SCHWANZ: [-10.6, 13.9], KIEFER: [kx(7.75), ky(32.25)], SCHNABEL: [kx(12.8), ky(30.0)], ACHSE: ACHSE.map(a => a.slice(0, 2)) };
const { lage, rumpf } = B.achse(ACHSE);
/* unter dem Auge läuft das Gesicht zum Schnabel hin schmal zu, Kopf und Kehle gemeinsam */
const schmalF = q => 1 + .95 * auf(7.1, 9.1, q[0]) * auf(32.9, 31.95, q[1]) * auf(27.4, 30.6, q[1]), schmal = p => [p[0], p[1], p[2] * schmalF(kb(p))];
/* Kopf: flacher runder Scheitel, Überaugenwulst, Wangen, nach vorn schmal in den Schnabel */
function kopf0(p) { const q = [p[0], p[1], Math.abs(p[2])];
let d = kugel(p, [6.2, 33.25, 0], [3.8, 2.9, 3.0], -.05); d = weich(d, kugel(p, [6.0, 32.1, 0], [3.2, 2.5, 3.15], -.1), 1.2); d = weich(d, kugel(p, [8.9, 33.2, 0], [2.5, 1.9, 1.6], -.36), 1.2);
  d = weich(d, kegel(p, [9.2, 32.5, 0], [11.0, 32.45, 0], 1.4, .55)[0], .8); d = weich(d, kegel(q, [9.6, 34.2, 1.0], [7.0, 34.6, 2.2], .30, .30)[0], .7);
  /* Mulde vor und um das Auge */ d = -weich(-d, kugel(q, [8.9, 33.35, 3.5], [2.2, 1.05, 1.5], 0), .8); return d; }
const kopf = p => { const q = kb(p); return KL.s * kopf0([q[0], q[1], q[2] * schmalF(q)]); };
const bein = (p, s) => kegel(p, [SK.KNIE[0] - 1.2, SK.KNIE[1] + .6, SK.KNIE[2] * s * .90], [SK.FERSE[0] - .5, SK.FERSE[1] + .2, SK.FERSE[2] * s], 4.5, 2.7);
const genau = p => { let d = rumpf(schmal(p)); if (by(p[1]) > 26) d = weich(d, kopf(p), 1.6 * KL.s); if (p[1] < SK.HUEFTE[1] + 4.6) for (const s of [1, -1]) d = weich(d, bein(p, s)[0], 1.5); return d; };
const KISTE = [[-15, 19], [3.5, 38.5], [-9.5, 9.5]], { feld, normal } = B.feld(genau, KISTE);
const bogen = B.bogen(SK);
/* Knochen: 0 Rumpf, 1 bis 5 Hals, 6 Kopf, 7 Unterschnabel, 8 und 9 Bein rechts und links, 10 Schwanz → [a, b, Anteil von b] */
/* Mundspalt: Höhe der Linie, vom Schnabel weich bis zum Winkel unter dem Auge. Um KIEFER dreht der Unterschnabel, ein Stück hinter dem Winkel: so öffnet sich der Winkel rund */
const BW = 8.75, WINKEL = kx(BW), SPALT = [[11.7, 31.52], [11.2, 31.72], [10.4, 31.93], [9.5, 32.02], [WINKEL, 31.98], [7.4, 31.8]];
const spaltB = x => { if (x >= SPALT[0][0]) return SPALT[0][1]; for (let i = 1; i < SPALT.length; i++) if (x >= SPALT[i][0]) { const a = SPALT[i], b = SPALT[i - 1]; return mi(a[1], b[1], (x - a[0]) / (b[0] - a[0])); } return SPALT[SPALT.length - 1][1]; };
const spalt = x => ky(spaltB(bx(x)));
/* Anteil am Unterschnabel: am Winkel halb, von dort über WEICH cm nach oben ganz Schädel, nach unten ganz Kiefer. unten: Seite des Spalts, dy Abstand davon */
const WEICH = .9, kiefer = (x, unten, dy = 0) => { const g = auf(7.5, BW, x), t = klemm((x - BW) / WEICH), r = .5 * Math.sqrt(1 - (1 - t) ** 2), n = auf(1.1, 0, dy); return unten ? g * mi(1, .5 + r, n) : g * (.5 - r) * n; };
function knochen(p, seite) {
  if (p[1] < SK.HUEFTE[1] + 1.6 && p[0] > -9) { const s = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, s); if (d < .5 && (t > .25 || rumpf(p) > .2)) return [0, s > 0 ? 8 : 9, auf(.05, .6, t)]; }
  if (p[1] < SK.HALS_A[1] - 3 || p[0] < SK.HALS_A[0] - 8) return p[0] < -10.5 ? [0, 10, auf(-10.5, -12.6, p[0])] : [0, 0, 0];
  let b = 0, d = 1e9; for (let i = -12; i <= 60; i++) { const t = i / 48, c = t < 0 ? V.p([...SK.HALS_A, 0], [...SK.HALS_TA, 0], t * 9) : t > 1 ? V.p([...SK.HALS_H, 0], [...SK.HALS_TH, 0], (t - 1) * 8) : bogen(t), e = Math.hypot(p[0] - c[0], p[1] - c[1]); if (e < d) { d = e; b = t; } }
  /* der Schädel selbst ist starr */ const q = kb(p), starr = auf(1.4, .5, kopf(p)) * auf(28.2, 31.4, q[1] + .7 * (q[0] - 6)); b = Math.max(klemm(b) * .92, starr); const k = klemm(b) * 6, i = Math.min(5, Math.floor(k));
  /* Kinn und Wange gehen mit dem Unterschnabel auf */ if (k > 5.9 && q[0] > 7.5) { const dy = q[1] - spaltB(q[0]), u = seite === undefined ? dy < 0 : seite < 0; return [6, 7, kiefer(q[0], u, Math.abs(dy)) * auf(5.9, 6, k) * auf(28.8, 30.2, q[1] + .4 * (q[0] - 8))]; }
  return [i, i + 1, k - i];
}
const K = { SK, WINKEL, spalt, kiefer, feld, normal, rumpf, kopf, bein, lage, knochen, bogen, KISTE };

/* ==================== 2. Kopf: Auge, Schnabel mit Wachshaut, Mundwinkel, Rachen, Zunge, Lidring ==================== */
const GELB = [62, 58, 56] /* Wachshaut unter den schwarzen Borsten */, HORN = [164, 150, 130], SPITZ = [46, 42, 42];
/* Auge: sitzt unter dem Wulst, schaut seitlich nach vorn */
const feldB = feld0 => p => feld0(kw(p)) / KL.s, normalB = n0 => p => n0(kw(p));
function auge(feld, normal) { const A = augeB(feldB(feld), normalB(normal)); return { ...A, ort: kw(A.ort), m: kw(A.m), r: A.r * KL.s }; }
function augeB(feld, normal) { const x = 7.8, y = 33.75; let z = 5; while (feld([x, y, z]) > 0) z -= .01; const n = normal([x, y, z]), N = V.e([n[0] * .6 + .33, n[1] * .4 - .02, n[2]]), r = .84; return { ort: [x, y, z], n: N, m: V.p([x, y, z], N, -.80), r, iris: [238, 224, 190], pupille: .40, ring: [176, 24, 14], ringab: .43 }; }
/* Oberschnabel: Firstlinie und Schneide von der Seite, halbe Breite. Bis t = .45 gelbe Wachshaut */
const FIRST = [[9.9, 32.9], [10.8, 33.25], [11.75, 33.15], [12.5, 32.75], [13.05, 31.95], [13.15, 30.85], [12.75, 29.75]], KANTE = [[10.2, 31.9], [10.85, 31.75], [11.45, 31.55], [12.0, 31.3], [12.4, 31.05], [12.65, 30.6], [12.7, 29.8]], BREIT = [[.66], [.70], [.68], [.58], [.45], [.27], [.03]];
const UNTEN_O = [[10.2, 32.02], [10.85, 31.87], [11.45, 31.68], [12.0, 31.43]], UNTEN_U = [[10.2, 31.15], [10.85, 30.92], [11.45, 30.8], [11.95, 30.95]], UNTEN_B = [[.62], [.54], [.42], [.14]];
function schnabel(feld0, normal0) {
  const feld = feldB(feld0), normal = normalB(normal0);
  const M = { P: [], N: [], C: [], K: [], D: [] };
  const gitter = B.gitter(M); /* gitter(Punkte zeilenweise, Spalten, Farbe(p, i), Knochen, Mitte(i) für die Richtung der Normalen) */
  { const P = [], W = 33, H = 56, m = []; for (let i = 0; i < H; i++) { const u = i / (H - 1) * 6, f = kurve(FIRST, u), k = kurve(KANTE, u), b = kurve(BREIT, u)[0]; for (let j = 0; j < W; j++) { const a = Math.PI * j / (W - 1), s = Math.sin(a), c = Math.cos(a), e = Math.pow(s, .8), z = b * Math.sign(c) * Math.pow(Math.abs(c), .72); /* Wachshaut etwas aufgewölbt */ const w = 1 + .05 * auf(2.6, 2.1, u) * auf(.0, .6, u); P.push([mi(k[0], f[0], e), mi(k[1], f[1], e * w), z * w]); m.push([mi(k[0], f[0], .3), mi(k[1], f[1], .3), 0]); } }
    gitter(P, W, (p, i) => { const u = Math.floor(i / W) / (H - 1) * 6, j = i % W, a = Math.PI * j / (W - 1), g = 1.2 + 1.35 * Math.sin(a) ** .7; /* Nasenloch */ let c = V.mi(HORN, SPITZ, auf(2.6, 4.4, u)); c = V.mi(GELB, c, auf(g - .20, g + .20, u)); return c; }, 6, i => m[i]); }
  /* Nasenloch: schräges dunkles Oval, in die Wachshaut gedrückt */
  for (const s of [1, -1]) { let k = 0, e = 9; M.P.forEach((p, i) => { const d = p[2] * s < .2 ? 9 : Math.hypot(p[0] - 11.28, p[1] - 32.72); if (d < e) { e = d; k = i; } }); const o = M.P[k], n = M.N[k], X = V.e(V.p([.85, .52, 0], n, -V.k([.85, .52, 0], n))), Y = V.x(n, X), P = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 17; j++) { const a = 2 * Math.PI * j / 16, q = i / 3; P.push(V.p(V.p(V.p(o, X, .19 * q * Math.cos(a)), Y, .11 * q * Math.sin(a)), n, .035 - .05 * q * q)); } gitter(P, 17, (p, i) => V.mi([20, 18, 18], [90, 82, 72], auf(.6, 1, Math.floor(i / 17) / 3)), 6, () => V.p(o, n, -1)); }
  { const P = [], W = 15, H = 14, m = []; for (let i = 0; i < H; i++) { const u = i / (H - 1) * 3, o = kurve(UNTEN_O, u), k = kurve(UNTEN_U, u), b = kurve(UNTEN_B, u)[0]; for (let j = 0; j < W; j++) { const a = Math.PI * j / (W - 1), e = Math.pow(Math.sin(a), .75); P.push([mi(o[0], k[0], e), mi(o[1], k[1], e), b * Math.cos(a)]); m.push([o[0], o[1], 0]); } } gitter(P, W, p => V.mi([92, 84, 76], HORN, auf(10.7, 11.2, p[0])), 7, i => m[i]);
  }
  /* Mund wie auf den Fotos: ein durchgehender gelber Wulst läuft oben vom Schnabel zum Winkel und unten zurück. Dahinter ein hohler Rachen, Dach am Schädel, Boden am Kiefer, hinten im Schlund treffen sie sich */
  const VORN = 11.0, lippe = (x, unten) => { let z = 4.5; const y = spaltB(x); while (feld([x, y, z]) > 0 && z > .2) z -= .01; const s = kurve(unten ? UNTEN_B : BREIT, klemm(unten ? (x - 10.2) / .5 : (x - 10.35) / .45, 0, unten ? 3 : 6))[0]; return mi(z, s, auf(9.9, 10.5, x)); };
  for (const s of [1, -1]) { const H = 61, W = 11, P = [], m = [], kn = []; for (let i = 0; i < H; i++) { const e = i / (H - 1) * 2 - 1, u = e > 0, t = Math.abs(e), x = BW + (VORN - BW) * t ** 1.5, w = Math.PI / 2 * (1 + Math.sign(e) * auf(0, 1.0, x - BW)), y = spaltB(x), z = lippe(x, u), n = V.e(V.mi(normal([x, y, z]), [0, 0, 1], auf(9.9, 10.5, x))), r = mi(.14, u ? .13 : .11, auf(0, .7, t)) * Math.sqrt(Math.max(.004, 1 - t ** 6)), auss = [Math.cos(w) * .12 - Math.sin(w), Math.cos(w), 0], A = V.e(V.p(auss, n, -V.k(auss, n))), c = V.p(V.p([x, y, z], n, .07 * (1 - .6 * auf(9.9, 10.6, x))), A, r * .7);
      for (let j = 0; j < W; j++) { const a = 2 * Math.PI * j / (W - 1), p = V.p(V.p(c, A, r * Math.cos(a)), n, r * .8 * Math.sin(a)); P.push([p[0], p[1], s * p[2]]); m.push([c[0], c[1], s * c[2]]); kn.push(6 + kiefer(x, u)); } } gitter(P, W, (p, i) => { const e = Math.abs(Math.floor(i / W) / (H - 1) * 2 - 1); return V.mi([14, 12, 12], [34, 30, 28], auf(0, .5, e)); }, kn, i => m[i]); }
  for (const u of [false, true]) { const H = 26, W = 13, P = [], m = [], kn = [], hinten = 7.5, vorn = u ? 11.55 : 11.9; for (let i = 0; i < H; i++) { const x = mi(hinten, vorn, i / (H - 1)), y = x > 11 ? kurve(u ? UNTEN_O : KANTE, klemm(u ? (x - 10.2) / .5 : x < 11.25 ? 1 + (x - 10.85) / .4 : x < 11.65 ? 2 + (x - 11.25) / .4 : 3 + (x - 11.65) / .28, 0, u ? 3 : 6))[1] : spaltB(x), z = x < BW ? lippe(BW, u) * Math.sqrt(klemm((x - hinten) / (BW - hinten))) : x > VORN ? kurve(u ? UNTEN_B : BREIT, klemm(u ? (x - 10.2) / .5 : 1.5 + (x - 11.05) / .4, 0, u ? 3 : 6))[0] * .94 : lippe(x, u) * .985;
      for (let j = 0; j < W; j++) { const q = j / (W - 1) * 2 - 1, wo = .34 * (1 - q * q) * auf(hinten, 8.9, x) * (u ? mi(1, .12, auf(9.0, 10.0, x)) : 1) * auf(vorn, 10.6, x); P.push([x, y + (u ? -.8 * wo : wo), z * q]); m.push([x, y + (u ? -3 : 3), 0]); { const xi = x - .95 * (1 - q * q); kn.push(6 + (xi < BW ? .5 : kiefer(xi, u))); } } }
    gitter(P, W, p => V.mi([66, 34, 30], u ? [168, 94, 86] : [150, 84, 74], auf(9.0, 11.2, p[0])), kn, i => V.p(M0(P[i]), m[i], 0)); function M0(p) { return [p[0], p[1] + (u ? -3 : 3), p[2]]; } }
  /* Zunge */ { const H = 12, W = 9, P = [], m = []; for (let i = 0; i < H; i++) { const t = i / (H - 1), x = mi(9.3, 11.1, t), b = .27 * Math.sqrt(Math.max(0, 1 - t ** 5)) + .01, y = spaltB(x) - .14 * (1 - t) - .03; for (let j = 0; j < W; j++) { const a = Math.PI * j / (W - 1); P.push([x, y + .11 * Math.sin(a) - .03 * Math.sin(a) ** 6, b * Math.cos(a)]); m.push([x, y - .5, 0]); } } gitter(P, W, p => V.mi([120, 56, 52], [212, 132, 122], auf(9.3, 10.4, p[0])), 7, i => m[i]); }
  /* Lider: Hautring vom Augapfel bis unter die Federn. Unten schmaler graugelber Saum, oben dunkel und vorgewölbt, nach vorn gesenkt */
  const A = augeB(feld, normal); for (const s of [1, -1]) { const n = [A.n[0], A.n[1], s * A.n[2]], X = V.e(V.x([0, 1, 0], n)), Y = V.x(n, X), vs = Math.sign(X[0]), W = 12, H = 57, P = [], m = [], f = []; for (let i = 0; i < H; i++) { const a = 2 * Math.PI * i / (H - 1), si = Math.sin(a), co = Math.cos(a), o1 = auf(-.05, .6, si), d = V.p(V.m(X, co * .76), Y, si * mi(.68, .50, auf(-.2, .4, si)) - co * vs * .09), rho = V.l(d), h = Math.sqrt(A.r ** 2 - rho ** 2), c = [A.m[0], A.m[1], s * A.m[2]], e = V.e(d); for (let j = 0; j < W; j++) { const t = j / (W - 1), br = mi(.13, .20, o1), k = klemm(t / .5) , aus = t < .5 ? br * k : br + (t - .5) * .7, hoch = h - .06 + mi(.10, .145, o1) * Math.sin(Math.PI * .5 * Math.min(1, k * 1.6)); let p = V.p(V.p(c, e, rho + aus), n, hoch); if (t > .5) { let g = [p[0], p[1], Math.abs(p[2])]; for (let q = 0; q < 3; q++) g = V.p(g, normal(g), -feld(g) - .10); g[2] *= s; p = V.mi(p, g, auf(.5, .85, t)); } P.push(p); m.push(c); f.push(t < .55 ? [206, 40, 24] : V.mi([40, 36, 36], [20, 18, 20], o1)); } } gitter(P, W, (p, i) => f[i], 6, i => m[i]); }
  M.P = M.P.map(kw); return M;
}
/* Stellen ohne Federn: Auge, Mundspalt und im Schnabel */
const imSchnabel = p => { if (p[0] < 10.55) return false; const u = klemm((p[0] - 10.4) / .55, 0, 3); return p[0] > 11.75 || p[1] < kurve(FIRST, u)[1] - .02 && p[1] > 31.6 && Math.abs(p[2]) < kurve(BREIT, u)[0] + .02; };
const kahl = (p, A) => { const q = kb(p), o = kb(A.ort); return Math.hypot(q[0] - o[0], q[1] - o[1], Math.abs(q[2]) - o[2]) < .80 || imSchnabel(q) || q[0] > BW - .1 && Math.abs(q[1] - spaltB(q[0])) < .12; };

/* ==================== 3. Kleingefieder: Länge, Strich und Farbe je Stelle, Farben sRGB ==================== */
const ROST = [190, 90, 30], ORANGE = [224, 130, 46], HELL = [240, 196, 130], CREME = [244, 224, 190], SCHWARZ = [24, 22, 24], DUNKEL = [46, 44, 48], GRAU = [112, 108, 108], WEISS = [236, 232, 222];
function kopffarbe(p, n, A, z, r) {
  const q = kb(p), o = kb(A.ort), x = q[0] - o[0], y = q[1] - o[1], a = Math.hypot(x, y);
  /* Grundfarbe: rahmgelb, nach unten und hinten rostorange */ let c = V.mi(HELL, ORANGE, klemm(auf(-.6, -3.2, y) + auf(-2.5, -6, x) * .5 + (r - .5) * .8)), rand = CREME, randb = .06, typ = 0, mc = [120, 60, 30], franse = .95, breit = .2, heb = .2;
  c = V.mi(c, ROST, auf(-2.2, -4, y) * z);
  /* helle Stirn und Scheitel, schwarz gestrichelt */ const stirn = auf(-2.2, -.6, x) * auf(.5, 1.0, y); if (stirn > .3) { c = V.mi(CREME, WEISS, z); if (rausch(q[0] * 3.2, q[1] * 3.2, q[2] * 3.2) > .62) c = V.mi(SCHWARZ, GRAU, z * .5); randb = 0; franse = .9; breit = .14; heb = .08; }
  /* graue Wange mit dunklen Stricheln unter dem Auge */ const wange = auf(-2.6, -1.4, x) * auf(.2, -.5, y) * auf(-2.7, -1.8, y); if (wange > .4) { c = V.mi([214, 204, 182], [176, 168, 150], z); if (z > .72) c = V.mi(SCHWARZ, GRAU, .4); franse = .9; breit = .13; heb = .08; }
  /* schwarze Maske: vom Schnabel über den Zügel um das Auge, nach hinten ein schmaler Strich */
  const maske = Math.max(auf(1.45, 1.0, Math.hypot(x, y * 1.15)), auf(-.2, .5, x) * auf(.85, .45, Math.abs(y + .55 + .28 * x - .12 * x * x * .5)), auf(1.0, 2.0, x) * auf(.3, -.3, y) * auf(-2.9, -2.2, y), auf(.55, .2, Math.abs(y - .9 + .05 * x)) * auf(-1.8, -.6, x) * auf(2.2, 1.0, x), auf(.40, .12, Math.abs(y - .05 + .16 * x)) * auf(-3.9, -3.0, x) * auf(-.4, -1.2, x));
  if (maske + (z - .5) * .5 > .45) { c = V.mi(SCHWARZ, DUNKEL, z * .35); randb = 0; franse = .9; breit = .16; heb = .06; rand = c; }
  return { c, rand, randb, typ, mc, w: 1, franse, breit, heb, kehle: auf(-1.9, -2.5, y) * auf(-2.6, .2, x) };
}
function wo(p, n) { const s = lage(p), x = p[0] - s.c[0], y = p[1] - s.c[1], b = x * s.n[0] + y * s.n[1], r = Math.hypot(b, p[2]) || 1, se = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, se), amBein = p[1] < SK.HUEFTE[1] + 1.6 ? auf(.6, .1, d) * auf(-.4, .4, rumpf(p)) : 0, q = kb(p); return { u: s.u, v: b / r, bein: amBein, t, kopf: auf(1.1, .2, kopf(p)) * auf(29.5, 31, q[1] + .3 * (q[0] - 6)), s, q }; }
const laenge = (p, n, A) => { const w = wo(p, n), q = w.q, o = kb(A.ort), schn = Math.hypot(q[0] - 11.2, q[1] - 32.7, q[2]); let L = linear([[0, 3.6], [1.5, 3.6], [3, 3.1], [4.5, 2.9], [5.5, 2.8], [6.4, 2.5], [7.2, 2.1], [8, 1.6]], w.u); L = mi(L, linear([[0, .3], [1.6, .45], [3, .75], [4.4, 1.15], [8, 2.0]], schn), w.kopf); L = mi(L, mi(3.8, 3.4, w.t), w.bein);
  /* Schopf: lange, abstehende Federn am Hinterkopf und im Nacken */ L *= 1 + .7 * auf(-1.6, -3.0, q[0] - o[0]) * auf(-1.6, .0, q[1] - o[1]) * auf(-7, -5, q[0] - o[0]);
  L = mi(L, Math.min(L, .55), auf(8.9, 9.7, q[0]) * auf(.1, .4, spaltB(q[0]) - q[1]) * auf(27.5, 28.5, q[1])); const a = Math.hypot(q[0] - o[0], q[1] - o[1], Math.abs(q[2]) - o[2]); return mi(Math.min(L, .36), L, auf(1, 2.2, a)); };
const abstand = p => p[1] < 13 && p[0] > -9 && bein(p, p[2] < 0 ? -1 : 1)[0] < .4 ? .2 : mi(.29, .17, auf(30, 32, by(p[1])));
function strich(p, n, A) {
  const w = wo(p, n), s = w.s, q = w.q; let d = V.m(s.t, -1); if (w.kopf > 0) { const x = V.e([q[0] - 11.6, q[1] - 32.7, q[2]]); d = V.e(V.mi(d, V.p(x, [-.1, -.25, 0]), w.kopf)); }
  if (w.v < 0 && w.u > 1.5) d = V.p(d, [0, -.45, 0]); { const o = kb(A.ort), schopf = auf(-1.6, -3.0, q[0] - o[0]) * auf(-1.0, .4, q[1] - o[1]) * auf(-7, -5, q[0] - o[0]); d = V.p(d, [-.2, .5, 0], schopf); } if (w.bein > 0) d = V.mi(d, V.e(V.p(SK.FERSE.map((x, i) => i === 2 ? x * Math.sign(p[2] || 1) : x), [SK.KNIE[0], SK.KNIE[1], SK.KNIE[2] * Math.sign(p[2] || 1)], -1)), w.bein); if (w.bein > 0) d = V.p(d, [-.1, -.7, 0], w.bein * auf(.1, .8, w.t));
  const e = [p[0] - A.ort[0], p[1] - A.ort[1], p[2] - Math.sign(p[2] || 1) * A.ort[2]], l = V.l(e); d = V.p(V.e(d), V.e(e), .8 * auf(1.6, .7, l) * auf(.75, .1, e[1] / l)); d = V.e(V.p(d, n, -V.k(d, n)));
  const dy = q[1] - spaltB(q[0]); if (q[0] > BW - .5 && q[0] < 11 && Math.abs(dy) < 1.1) { const weg = V.p([0, Math.sign(dy), 0], n, -n[1] * Math.sign(dy)), e = V.e(weg), hin = V.k(d, e); if (hin < .12) d = V.p(d, e, (.12 - hin) * auf(1.1, .35, Math.abs(dy))); }
  return V.e(d);
}
function farbe(p, n, A, zz) {
  const w = wo(p, n), r = rausch(p[0] * .55 + 9, p[1] * .55, p[2] * .55 + 40), r2 = rausch(p[0] * 1.3, p[1] * 1.3 + 30, p[2] * 1.3), z = zz(), q = w.q;
  /* Federhosen: rahmorange */ const hose = w.bein > .35; if (hose) return { c: V.mi(V.mi(HELL, CREME, z), ORANGE, auf(.5, 1, r) * .8), franse: .98, breit: .2, heb: .3, fall: w.t > .6 ? -.02 : undefined };
  if (w.kopf > .5) return kopffarbe(p, n, A, z, r);
  /* Oberseite dunkel: erst hinter dem Hals, die Grenze läuft von der Schulter zum Rücken */
  const oben = w.v > .22 + (r - .5) * .3 - .35 * auf(3.6, 2.4, w.u) && w.u + (r - .5) * .8 < 5.6;
  if (oben) return { c: V.mi(SCHWARZ, DUNKEL, z), rand: z > .5 ? CREME : GRAU, randb: z > .5 ? .12 + .1 * zz() : .06, franse: .3, breit: .3, heb: .24 };
  /* Halsseite und Brust kräftig orange, Bauch nach hinten rahmfarben */
  const tief = auf(5.4, 3.2, w.u) * 1.1 + auf(-.3, -.9, w.v) * .2;
  let c = V.mi(V.mi(ORANGE, ROST, auf(.3, .8, r) * auf(4.2, 6.2, w.u)), V.mi(HELL, CREME, z), klemm(tief + (r2 - .5) * .7));
  /* lockeres Halsband aus dunklen Flecken */ const band = auf(.45, .05, Math.abs(w.u - 4.85 - .25 * w.v)) * auf(-.95, -.7, w.v); if (band > .3 && r2 > .57 && z < .45) return { c: V.mi(SCHWARZ, [120, 70, 40], z * z), franse: .9, breit: .2, heb: .2 };
  const hals = auf(5.2, 6.6, w.u);
  return { c, rand: HELL, randb: .06 + .08 * zz(), franse: .95, breit: mi(.34, .2, hals), heb: .2 + .1 * hals, kehle: hals };
}
/* Bart, Schultern und Unterschwanzdecken */
function reihen(feld, normal) {
  const R = [], T = V.e([-.93, -.37, 0]), O = [-T[1], T[0], 0], haft = p => { for (let i = 0; i < 6; i++) p = V.p(p, normal(p), -feld(p) * .8); return p; };
  const lege = (x, y, z, L, unten, spreiz, f) => { let p = [x, y, z]; if (unten === false) p = haft(p); else for (let i = 0; i < 8; i++) p = V.p(p, V.e([0, 1, 2].map(k => rumpf(p.map((x, j) => x + (j === k ? .1 : 0))) - rumpf(p.map((x, j) => x - (j === k ? .1 : 0))))), -rumpf(p) * .8); const n0 = V.e(V.p(V.m(O, unten === false ? -1 : 1), [0, 0, z * .28])), d = V.e(V.p(V.p(T, O, unten || 0), [0, 0, z * spreiz])), n = V.e(V.p(n0, d, -V.k(n0, d))); R.push([p, { d, n, L, fall: 0, f }]); };
  let k = 0; const z1 = () => (++k * .6180339) % 1;
  for (let r = 0; r < 6; r++) for (let i = 0; i < 7; i++) { const z = (i - 3.25 + (r % 2) * .5) * .7; lege(-11.4 + r * 1.0, 11.0 + r * .35, z * .7, 7.0 - r * .3, Math.min(r * .06, .2), .04, { c: V.mi(HELL, CREME, z1()), franse: .9, breit: .25, heb: .14 }); }
  for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) { const z = (i - 3 + (r % 2) * .5) * .7; lege(-10.4 + r * 1.4, 17.6 + r * .8, z, 6 - r * .5, false, .06, { c: V.mi(SCHWARZ, DUNKEL, z1()), rand: GRAU, randb: .08, franse: .35, breit: .28, heb: .08 }); }
  /* weiße Spitzen am Flügelbug */ for (let i = 0; i < 10; i++) lege(5.4 - i * .35 + z1() * .6, 23.2 - i * .12 - z1(), 6.0, 2.6, false, .1, { c: WEISS, franse: .9, breit: .12, heb: .1 });
  for (let i = 0; i < 10; i++) lege(5.4 - i * .35 + z1() * .6, 23.2 - i * .12 - z1(), -6.0, 2.6, false, .1, { c: WEISS, franse: .9, breit: .12, heb: .1 });
  /* Borstenbart: schwarze Borsten am Schnabelgrund, hängen über das Kinn nach vorn unten */
  for (const se of [1, -1]) for (let i = 0; i < 60; i++) { const f = z1(), g = z1(), bp = [9.45 + 1.15 * f, 31.45 - .5 * g, se * (.35 + .5 * g)], p = kw(bp), d = V.e([.38 + .3 * (g - .5), -1, se * .12 * f]), n = V.e(V.p([.6, .2, se * .8], d, -V.k([.6, .2, se * .8], d))); R.push([p, { d, n, L: (.8 + 1.5 * f * (1 - g * .4)) * KL.s, fall: 0, f: { c: SCHWARZ, rand: SCHWARZ, franse: .9, breit: .09, heb: 0 } }]); }
  return R;
}

/* ==================== 4. Flügel und Schwanz ==================== */
/* Jede Feder hat eine gefaltete Lage auf der Körperseite und eine offene Lage in der Flügelfläche.
   gefaltet: u nach hinten entlang der Flügelachse, w quer nach oben, beides cm auf der Hülle, h Höhe darüber
   offen:    X nach hinten, Y nach außen ab Schulter, Winkel phi (0 = nach hinten, 90 = nach außen)
   FEDERN: g Gruppe (0 Handschwinge, 1 Armschwinge, 6 Schirmfeder, 2 Decke oben, 3 Unterflügel, 5 Daumenfittich), z gefaltet, o offen, B halbe Breite, finger 1 = gefingert */
const ACHSE0 = [8.2, 22.0], AD = [-.946, -.325], AN = [-.325, .946]; /* Achse des angelegten Flügels: Bug, nach hinten, nach oben */
/* Hülle des angelegten Flügels: Mitte, halbe Höhe und halbe Breite entlang der Achse */
const HM = [[-4, -.6], [2, -1.2], [8, -1.2], [14, -.6], [19, -.2], [24, -.2], [32, -1.0], [40, -1.6], [48, -2.0]], HH = [[-5, 2.4], [-3, 3.5], [-1, 4.4], [1, 5.2], [3, 5.7], [6, 6.1], [9, 6.1], [14, 5.3], [20, 4.2], [26, 3.0], [32, 2.3], [40, 1.6], [48, 1.2]], HB = [[-5, 2.5], [-3.5, 3.6], [-2, 4.7], [0, 6.4], [2, 7.4], [5, 7.8], [9, 7.4], [14, 6.2], [19, 4.8], [24, 3.7], [30, 2.8], [40, 1.8], [48, 1.3]];
const { quer } = Greif3d.huellen({ ACHSE0, AD, AN, HM, HH, HB }), tafel = Greif3d.tafel, wuerfel = B.wuerfel, G = Math.PI / 180;
const LANG = 1.28, ELLE = [4.6, 9], HANDG = [-2, 19.5], SPITZE = [.2, 28.2];
const FEDERN = (() => {
  const F = [], neu = (g, i, f, z, o, B, extra = {}) => F.push({ g, i, f, z, o, B, ...extra });
  const arm = f => { /* f 0 Handgelenk bis 1 Körper: Ansatz der Armschwingen */ const T = [[-.6, 19.6], [2.0, 14.6], [4.6, 9.4], [5.2, 5], [4.6, .8]], u = f * 4, i = Math.min(3, Math.floor(u)), t = u - i; return [mi(T[i][0], T[i + 1][0], t), mi(T[i][1], T[i + 1][1], t)]; }, vorn = Y => Y < 19.5 ? mi(-1.6, -3.4, auf(0, 12, Y)) : mi(-3.4, -.4, (Y - 19.5) / 9);
  const PL = [19.8, 21, 22.6, 24.6, 27, 29.2, 30.2, 29.4, 26.4, 20.5], PW = [9, 13.5, 19, 25.5, 33, 41, 49.5, 58, 67, 76];
  for (let i = 0; i < 10; i++) { const f = i / 9, zt = [29, 30.6, 32.2, 33.8, 35.2, 36.4, 37.2, 37.3, 36.0, 32.6][i]; neu(0, i, f, { a: [mi(9.5, 6.5, f), mi(-2.2, -4.0, f)], b: [zt, quer(zt, mi(.85, .20, f))], h: .02 + .02 * f }, { p: [mi(HANDG[0] + 1.2, SPITZE[0], f), mi(HANDG[1] + .9, SPITZE[1], Math.pow(f, .85))], w: PW[i], L: PL[i], h: .0 - .035 * i }, i > 4 ? 1.45 : 1.75, { finger: i > 4 ? 1 : 0, weit: i > 4 ? 1.55 : 1.42 }); }
  const NA = 14; for (let i = 0; i < NA; i++) { const f = i / (NA - 1), s = auf(.62, 1, f), zt = mi(24.5, 30.8, auf(0, .62, f)) - 6.0 * s + .35 * wuerfel(i, 1); neu(i > 10 ? 6 : 1, i, f, { a: [mi(5.5, 10.5, f), quer(8, mi(-.52, .85, f) + .2 * auf(.7, 1, f))], b: [zt, quer(zt, mi(-.72, 1.12, Math.pow(f, .9)) + .30 * auf(.72, 1, f))], h: .16 + .012 * i }, { p: arm(f), w: mi(9, -7, f), L: mi(19.4, 18.8, f) - 5.6 * s + .9 * Math.sin(Math.PI * f), h: .02 + .03 * i }, i > 10 ? 2.0 : 1.95); }
  /* Handdecken, Daumenfittich */ for (let i = 0; i < 10; i++) { const f = i / 9; neu(2, i, f, { a: [mi(5, 3.6, f), mi(-3.0, -4.3, f)], b: [mi(15.5, 13.5, f), mi(-3.1, -4.0, f)], h: .30 }, { p: [mi(HANDG[0] + .3, SPITZE[0] - .5, f), mi(HANDG[1] + .6, SPITZE[1] - .4, f)], w: mi(12, 78, Math.pow(f, 1.1)), L: mi(8.8, 7.0, f), h: .30 }, 1.25, { art: 1 }); }
  for (let i = 0; i < 3; i++) neu(5, i, i / 2, { a: [3.4, -3.3 - .1 * i], b: [11 - 1.8 * i, -3.9 - .1 * i], h: .36 + .05 * i }, { p: [-2.7, 20.2 + .3 * i], w: 60 + 7 * i, L: 7.6 - 1.3 * i, h: .42 + .06 * i }, .95);
  /* große, mittlere, kleine Armdecken wie Dachziegel, innen über außen: wenige, breite, runde Federn, jede etwas anders. z0, z1 Spitze am Handgelenk und am Körper */
  const reihe = (n, art, z0, z1, bo, L0, B, vo, ho) => { for (let i = 0; i < n; i++) { const k = art * 17 + i, f = klemm((i + (art % 2) * .5) / (n - .5)), r = arm(f), x = mi(r[0], vorn(r[1]), vo), L1 = L0 * (1 + .08 * wuerfel(k, 2)), zt = mi(z0, z1, f) + bo * Math.sin(Math.PI * f) + .42 * wuerfel(k, 3) + (art > 3 ? 1.5 * Math.pow(1 - f, 3) : 0), a = mi(-.60, .86, f) + .035 * wuerfel(k, 4); neu(2, i, f, { a: [zt - L1, quer(Math.max(1, zt - L1), a * .98)], b: [zt, quer(Math.max(1, zt), a)], h: .30 + .05 * (art - 2) }, { p: [x, mi(r[1], r[1] * 1.03, vo)], w: mi(10, -6, f) + 3 * wuerfel(k, 5), L: L0 * mi(1, .84, auf(.7, 1, f)) * (1 + .05 * wuerfel(k, 6)), h: ho + .012 * i }, B * (1 + .12 * wuerfel(k, 7)), { art, weit: 1.9 - .06 * art }); } };
  reihe(11, 2, 16.6, 22.0, .6, 9.4, .95, .08, .46);
  reihe(9, 3, 12.9, 17.6, .8, 7.0, 1.12, .30, .60);
  reihe(8, 4, 10.1, 13.8, .7, 5.6, 1.16, .46, .66); reihe(8, 5, 7.6, 10.6, .6, 4.9, 1.10, .585, .61); reihe(8, 6, 5.5, 7.8, .5, 4.3, 1.04, .71, .56); reihe(8, 7, 3.7, 5.3, .4, 3.7, .98, .835, .51); reihe(8, 8, 2.1, 3.1, .3, 3.2, .92, .96, .46);
  /* Unterflügeldecken, nur am offenen Flügel zu sehen */
  for (let r = 0; r < 5; r++) for (let i = 0; i < 14; i++) { const f = i / 13, a = arm(f), x = mi(a[0], vorn(a[1]), [.05, .28, .48, .68, .88][r]); neu(3, i, f, { a: [mi(5, 9, f), mi(-3, 4, f)], b: [mi(10, 14, f), mi(-3, 4, f)], h: .06 }, { p: [x, a[1]], w: mi(10, -6, f), L: [8.4, 6.2, 5, 4.4, 3.6][r], h: -.24 - .07 * r }, 1.45 - .08 * r, { art: r, unter: 1 }); }
  for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) { const f = i / 9; neu(3, i, f, { a: [mi(5, 4, f), mi(-3, -4, f)], b: [mi(12, 10, f), -3.6], h: .05 }, { p: [mi(HANDG[0] + .3 - r * .6, SPITZE[0] - .3 - r * .2, f), mi(HANDG[1] + .5, SPITZE[1] - .3, f)], w: mi(12, 78, Math.pow(f, 1.1)), L: mi([8.2, 5.6, 3.6][r], [6.4, 4.4, 3][r], f), h: -.42 - .07 * r }, 1.25, { art: 5 + r, unter: 1 }); }
  /* Bartgeier: sehr lange, schmale Flügel mit spitzer Hand. Angelegt reichen sie fast bis zur Schwanzspitze */
  for (const f of F) { const Y = f.o.p[1], zur = .24 * Math.max(0, Y - 19); f.o.p = [f.o.p[0] - 1.2 * Math.exp(-(((Y - 19) / 9) ** 2)) + zur, Y * LANG]; const finger = f.g === 0 && f.finger; f.o.L *= finger ? 1.0 : f.unter ? .95 : .82; f.B *= finger ? .86 : .95; if (f.g === 0) { f.z.b = [f.z.b[0] + 5.5 * auf(0, .6, f.f), f.z.b[1]]; } if (finger) f.weit = 1.28; }
  return F;
})();
/* Schulterfedern: am Rumpf fest, liegen über dem Flügel und schließen den Rücken. Oberschwanzdecken: decken Bürzel und Schwanzansatz */
const SCHULTER = (() => { const S = []; for (let r = 0; r < 7; r++) for (let i = 0; i < 4; i++) { const k = r * 11 + i, f = (i + (r % 2) * .5) / 3.5, zt = [3.4, 5.7, 8.1, 10.7, 13.4, 16.3, 19.2][r] - f * [.2, .4, .7, 1.1, 1.6, 2.2, 2.6][r] + .5 * wuerfel(k, 11), Le = [4.8, 5.4, 6.0, 6.8, 7.8, 8.8, 9.6][r] * (1 + .06 * wuerfel(k, 12)), a = mi(1.50, .56, f) + .04 * wuerfel(k, 13); S.push({ a: [zt - Le, quer(Math.max(0, zt - Le), a + .03)], b: [zt, quer(Math.max(0, zt), a - .02)], h: [.5, .75, .88, .92, .92, .9, .85][r], B: [1.1, 1.2, 1.32, 1.42, 1.5, 1.55, 1.5][r] * (1 + .08 * wuerfel(k, 14)), r, i }); } return S; })();
const BUERZEL = (() => { const S = [], Y = [[8, 6.3], [12, 5.9], [16, 5.0], [20, 3.6], [24, 2.1], [30, .4]], Z = [[8, 6.2], [14, 5.0], [18, 3.7], [22, 2.9], [30, 2.6]], C = [[8, 0], [19, .4], [30, -1.6]], pt = (u, a) => { const c = tafel(C, u), y = c + (tafel(Y, u) - c) * Math.cos(a), z = tafel(Z, u) * Math.sin(a); return [ACHSE0[0] + AD[0] * u + AN[0] * y, ACHSE0[1] + AD[1] * u + AN[1] * y, z]; }; [[18, 27.6, 5], [14.6, 23.4, 5], [11.4, 19, 4]].forEach(([u0, u1, n], r) => { for (let i = 0; i < n; i++) { const a = ((i + .5) / n * 2 - 1) * 1.05, e = u1 - 1.6 * a * a + .3 * wuerfel(i, r + 20); S.push({ P: [pt(u0, a), pt((u0 + e) / 2, a * .97), pt(e, a * .9)], w: [[.4, 1, 1], [0, .4, .9], [0, 0, .35]][r], a, r, i, B: 1.75 }); } }); return S; })();
/* Schwanz: je Feder Winkel w (Grad), Wölbung dach und Höhe hoch, jeweils [zu, gefächert], Ansatz z, Länge L, halbe Breite B. s Seite, k Nummer von der Mitte */
const SCHWANZ = { richtung: [-.92, -.39, 0], oben: [-.39, .92, 0], federn: [...Array(12)].map((_, i) => { const s = i % 2 ? 1 : -1, k = Math.floor(i / 2), f = (k + .5) / 6; return { s, k, w: [s * f * 4, s * f * 36], z: s * f * 1.7, dach: [s * f * .95, s * f * .12], hoch: [.55 - k * .10 - f * f * .9 - (s > 0 ? .04 : 0), .55 - k * .10 - (s > 0 ? .04 : 0)], L: 24.5 - 2.1 * k /* Keil: die mittleren am längsten */, B: 1.7, bi: -.02, zz: (i * .37 + .2) % 1, sw: .010 }; }) };

/* ==================== 5. Farben und Muster der großen Federn (Schattierer, GLSL) und Kleinigkeiten ==================== */
/* muster setzt die Farbe c (linear, nicht sRGB). Zu haben: g Gruppe, ar Reihe/Art, i Nummer in der Gruppe, vE.y ebenso, z Zufall je Feder,
   x quer (-1 bis 1, außen positiv), ax = |x|, y entlang (0 Ansatz bis 1 Spitze), r Abstand vom Schaft im Umriss, kr Rand einschließlich Spitze,
   un Unterseite, vF.z gefingert, vL Länge, band(y, Anzahl, Breite, Zufall) Querbänder, hs(vec2) Zufall. Gruppe 4 ist der Schwanz */
const GLSL = {
  konst: `const vec3 DU=vec3(.018,.017,.019),BR=vec3(.040,.035,.033),HE=vec3(.20,.17,.15),SW=vec3(.008,.008,.009),WE=vec3(.62,.59,.55),GR=vec3(.085,.082,.085);`,
  muster: `
  if(g<.5){/* Handschwingen: schiefergrau bis schwarz, unten etwas heller */if(un){c=mix(GR*1.7,DU*1.5,smoothstep(.35,.85,y));}else{c=mix(DU,GR*.55,z*.6);}c=mix(c,WE*.55,(1.-smoothstep(.015,.04,ax))*.5*(1.-smoothstep(.45,.8,y)));}
  else if(g<1.5||g>5.5){/* Armschwingen und Schirmfedern */if(un){c=mix(GR*1.8,DU*1.4,smoothstep(.65,.92,y));}else{c=mix(DU,GR*.7,z*.7);}c=mix(c,WE*.6,(1.-smoothstep(.015,.04,ax))*.55*(1.-smoothstep(.55,.85,y)));}
  else if(g<2.5){/* Deckfedern: schwarz mit weißen Schaftstrichen, die in einen Tropfen auslaufen */float h1=hs(vec2(z,3.)),h2=hs(vec2(z,8.));c=mix(SW*1.3,BR*.9,h1*.8);float st=(1.-smoothstep(.028,.075,ax))*smoothstep(.15,.35,y)*(1.-smoothstep(.9,.98,y));c=mix(c,WE*mix(.75,1.1,h2),st*step(.55,h2)*.42);c=mix(c,HE,smoothstep(.93,.99,max(r,y))*step(.6,h1)*.7);}
  else if(g<3.5){/* Unterflügeldecken schwarzbraun mit feinen hellen Strichen */c=mix(SW*1.4,BR*1.0,hs(vec2(z,5.)));c=mix(c,HE*1.2,(1.-smoothstep(.02,.06,ax))*smoothstep(.3,.6,y)*step(.55,hs(vec2(z,9.)))*.8);}
  else if(g<4.5){/* Schwanz: dunkel schiefergrau mit hellem Schaft */if(un){c=mix(GR*1.6,DU*1.3,smoothstep(.55,.95,y));}else{c=mix(GR*.85,DU,.3+.5*z);}c=mix(c,WE*.55,(1.-smoothstep(.015,.04,ax))*.55*(1.-smoothstep(.7,.92,y)));}
  else if(g<5.5)c=un?DU*1.4:mix(SW,BR*.8,r);
`,
  schaft: [.10, .08, .07], bauch: [.62, .36, .15], lid: [[.10, .09, .085], [.34, .30, .27]],
  rund: [.30, .24, .42, .45, .13, .35], kerbe: [.60, .56, .56, .72, .80], atem: [28, 20],
  lauf: [.62, .40, .20]
};

/* ==================== 6. Beine, Rumpfform im Flug, Verhalten ==================== */
const BEIN = { farbe: [128, 126, 126], kralle: [30, 28, 30], knie: .9, lauf: [.82, .12, .22] /* Halbmesser, Zugabe oben, unten */, sohle: .42,
  zehen: [[.56, 3.1], [0, 4.0], [-.60, 3.0]] /* [Winkel, Länge] */, zehR: [.55, .38, .08], hinten: [2.0, 1.5] /* Zehe, Kralle */, krallen: [1.3, 1.4, 1.5], krallR: [.32, .03],
  befiedert: { bis: .82, reihen: 8, rund: 11, L: 3.0, B: .8, dick: .9 } };
/* Rumpf im Flug: je Achsenpunkt Faktor [oben, unten, seitlich], beuge: wie stark die Kehlseite beim Beugen nachgibt. knieFlug [zurück, hoch, enger], laufFlug: Lauf kürzer */
const FORM = { schmal: [[.92, .80, .84], [.84, .66, .78], [.80, .62, .76], [.78, .64, .77], [.78, .68, .79], [.80, .74, .77], [.86, .80, .74], [.94, .90, .80], [1, 1, .96]], beuge: [0, 0, 0, .06, .20, .40, .50, .40, 0], knieFlug: [4.2, 4.2, .42], laufFlug: .38 };
/* Verhalten: nur was vom Mäusebussard abweicht, alle Schlüssel stehen oben in js/greif3d-leben.js (VH) */
/* Segelt fast ohne Schlag mit flachen Flügeln. Rumpf liegt schon sitzend flacher, darum andere Neigungen als beim Bussard (NICK und die Landung um .38 flacher) */
const VH = { schlag: 1.8, schlagAbflug: 2.2, bremsschlag: 2.6, nick: -.42, V: 700, R: 2000, flug: { hub: [.09, .06, .24], amp: [.44, .64, .34], hand: .11, faecher: [.45, .2, .9] }, ruettel: { anteil: 0 },
  land: { steig: [[-1.35, "NICK"], [-1.05, -.24], [-.75, .36], [-.45, .72], [-.18, .80], [0, .62], [.14, .20], [.30, -.12], [.52, -.10], [.85, -.01], [1.15, 0]] }, rufen: { offen: .46, takt: 1.4, n: 2 } };

return {
  name: "Bartgeier", laenge_cm: 110, spannweite_cm: 265, mcm: .1272 /* Maß der App je echtem cm, aus der .v3d des Baukastens */, saat: 20270102,
  app: { bau: "greif", box: [[-34, 17], [-1.5, 35]], mitte: [0, 19, 0], stand: [1.2, 0, 3.9], spann: 83, schwanz: 24, wesen: { gleiten: .9, gewichte: { ruetteln: 0 } } },
  K, auge, schnabel, kahl, GF: { laenge, abstand, strich, farbe, reihen },
  haut: { h: .42 /* Maschenweite */, tief: p => -.16 - .5 * auf(17, 21, p[1]) * auf(29, 26.5, p[1]) },
  mund: { yMin: ky(29), innen: (x, y) => bx(x) >= 10.7 && by(y) <= 32.5 && by(y) >= 30, kehlAb: kx(7) },
  fl: { ACHSE0, AD, AN, HM, HH, HB, FEDERN, SCHULTER, BUERZEL, p: { hand: [-3.2, 19.5 * LANG], knick: [17.5 * LANG, 20.5 * LANG], hd: 19.8 * LANG, NY: 36, wink: [14, 29], twist: 29, wende: [11.5, 25] } },
  sw: SCHWANZ, glsl: GLSL, bein: BEIN, form: FORM, vh: VH, haken: {},
  schatten: { r: [30, 84], mitte: [[-7, 16], [0, 20]] },
  kopfExtra: {},
  ansichten: (() => { const F = { flug: 1, nick: -.42, schlank: 1, fl: 1, fr: 1, al: .09, ar: .09, hl: .11, hr: .11, last: .10, faecher: .55, hv: 3, hh: -1.7, fuss: [[-13, 14.2, 1.8, 0, .8, 2.6], [-13, 14.2, -1.8, 0, .8, 2.6]], bodenlos: true }; return { unten: [90, -78, [-2, 19, 0], 72, F], oben: [90, 78, [-2, 19, 0], 72, F], flugv: [90, 2, [0, 21, 0], 66, F], flugs: [0, 4, [-7, 19, 0], 34, F], flug: [35, -16, [-2, 19, 0], 72, F], fkopfs: [0, 0, [14, 20, 0], 9, F] }; })()
};
};

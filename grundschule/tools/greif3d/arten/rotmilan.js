/* Rotmilan: ERSTER ROHENTWURF, nur um zu zeigen, dass eine zweite Art durchläuft (Kopie vom Mäusebussard mit wenigen geänderten Werten:
   Maße, Gabelschwanz, Rostrot, grauer Kopf, Flügel etwas länger). Noch nicht in die App eingebaut, Form, Kopf, Gefieder und Verhalten fehlen.
   Fertig machen nach ../NEUES_MODELL.md, nur diese Datei ändern. */
"use strict";
const { klemm, mi, auf, V, kurve, tafel: linear, rausch } = require("../rechnen.js"), B = require("../bau.js"), { kugel, kegel, weich } = B;
require("../../../js/greif3d.js"); /* Greif3d: Hüllentafeln wie im Browser */
module.exports = kleid => {

/* ==================== 1. Körper: Form als Abstandsfeld (unter 0 ist innen), Gelenke, Knochenbindung ==================== */
/* Maße vom Seitenfoto (27 Bildpunkte je cm, Vogel 54 cm). Achse vom Schwanzansatz bis zum Hinterkopf: [x, y, Halbmesser oben (Rücken), unten (Bauch), seitlich]. Immer 9 Punkte */
const ACHSE = [[-12.4, 11.9, 1.5, 2.8, 2.2], [-10, 13.4, 2.8, 4.5, 3.6], [-7, 15.3, 4.3, 6.0, 4.9], [-3.6, 17.7, 5.6, 6.8, 6.0], [0, 20.7, 6.8, 6.9, 6.7], [2.9, 24, 7.0, 6.5, 6.5], [4.7, 27.4, 6.1, 4.9, 5.4], [5.6, 30.2, 5.0, 3.9, 4.4], [6.2, 32.4, 3.8, 3.4, 3.6]];
/* Gelenke. HALS: Hals von A (Rumpf) bis H (Schädel), in js/greif3d.js als Bogen nachgerechnet */
const SK = { HUEFTE: [-2.2, 15.4], KNIE: [-.6, 13.6, 4.5], FERSE: [-4.1, 6.7, 3.9], FUSS: [-.4, .75, 3.5], HALS_A: [2.9, 24], HALS_TA: [.50, .866], HALS_H: [6, 31.6], HALS_TH: [.28, .96], SCHWANZ: [-11.6, 12.3], KIEFER: [7.75, 32.25], SCHNABEL: [12.6, 30.2], ACHSE: ACHSE.map(a => a.slice(0, 2)) };
const { lage, rumpf } = B.achse(ACHSE);
/* unter dem Auge läuft das Gesicht zum Schnabel hin schmal zu, Kopf und Kehle gemeinsam */
const schmal = p => [p[0], p[1], p[2] * (1 + 1.1 * auf(7.1, 9.1, p[0]) * auf(32.9, 31.95, p[1]) * auf(27.4, 30.6, p[1]))];
/* Kopf: flacher runder Scheitel, Überaugenwulst, Wangen, nach vorn schmal in den Schnabel */
function kopf0(p) { const q = [p[0], p[1], Math.abs(p[2])];
let d = kugel(p, [6.2, 33.4, 0], [3.8, 3.15, 3.4], -.06); d = weich(d, kugel(p, [6.0, 32.1, 0], [3.2, 2.6, 3.85], -.1), 1.2); d = weich(d, kugel(p, [8.6, 33.3, 0], [2.5, 2.15, 1.55], -.34), 1.2);
  d = weich(d, kegel(p, [9.2, 32.5, 0], [11.0, 32.45, 0], 1.4, .55)[0], .8); d = weich(d, kegel(q, [9.6, 34.35, 1.2], [6.9, 34.95, 2.55], .38, .38)[0], .7);
  /* Mulde vor und um das Auge */ d = -weich(-d, kugel(q, [8.9, 33.35, 3.5], [2.2, 1.05, 1.5], 0), .8); return d; }
const kopf = p => kopf0(schmal(p));
const bein = (p, s) => kegel(p, [SK.KNIE[0] - 1.2, SK.KNIE[1] + .6, SK.KNIE[2] * s * .90], [SK.FERSE[0] - .5, SK.FERSE[1] + .2, SK.FERSE[2] * s], 3.3, 1.75);
const genau = p => { let d = rumpf(schmal(p)); if (p[1] > 26) d = weich(d, kopf(p), 1.6); if (p[1] < 20) for (const s of [1, -1]) d = weich(d, bein(p, s)[0], 1.5); return d; };
const KISTE = [[-15, 13], [3.5, 38.5], [-9.5, 9.5]], { feld, normal } = B.feld(genau, KISTE);
const bogen = B.bogen(SK);
/* Knochen: 0 Rumpf, 1 bis 5 Hals, 6 Kopf, 7 Unterschnabel, 8 und 9 Bein rechts und links, 10 Schwanz → [a, b, Anteil von b] */
/* Mundspalt: Höhe der Linie, vom Schnabel weich bis zum Winkel unter dem Auge. Um KIEFER dreht der Unterschnabel, ein Stück hinter dem Winkel: so öffnet sich der Winkel rund */
const WINKEL = 8.75, SPALT = [[11.7, 31.52], [11.2, 31.72], [10.4, 31.93], [9.5, 32.02], [WINKEL, 31.98], [7.4, 31.8]];
const spalt = x => { if (x >= SPALT[0][0]) return SPALT[0][1]; for (let i = 1; i < SPALT.length; i++) if (x >= SPALT[i][0]) { const a = SPALT[i], b = SPALT[i - 1]; return mi(a[1], b[1], (x - a[0]) / (b[0] - a[0])); } return SPALT[SPALT.length - 1][1]; };
/* Anteil am Unterschnabel: am Winkel halb, von dort über WEICH cm nach oben ganz Schädel, nach unten ganz Kiefer. unten: Seite des Spalts, dy Abstand davon */
const WEICH = .9, kiefer = (x, unten, dy = 0) => { const g = auf(7.5, WINKEL, x), t = klemm((x - WINKEL) / WEICH), r = .5 * Math.sqrt(1 - (1 - t) ** 2), n = auf(1.1, 0, dy); return unten ? g * mi(1, .5 + r, n) : g * (.5 - r) * n; };
function knochen(p, seite) {
  if (p[1] < 17 && p[0] > -9) { const s = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, s); if (d < .5 && (t > .25 || rumpf(p) > .2)) return [0, s > 0 ? 8 : 9, auf(.05, .6, t)]; }
  if (p[1] < 21 || p[0] < -5) return p[0] < -10.5 ? [0, 10, auf(-10.5, -12.6, p[0])] : [0, 0, 0];
  let b = 0, d = 1e9; for (let i = -12; i <= 60; i++) { const t = i / 48, c = t < 0 ? V.p([...SK.HALS_A, 0], [...SK.HALS_TA, 0], t * 9) : t > 1 ? V.p([...SK.HALS_H, 0], [...SK.HALS_TH, 0], (t - 1) * 8) : bogen(t), e = Math.hypot(p[0] - c[0], p[1] - c[1]); if (e < d) { d = e; b = t; } }
  /* der Schädel selbst ist starr */ const starr = auf(1.4, .5, kopf(p)) * auf(28.2, 31.4, p[1] + .7 * (p[0] - 6)); b = Math.max(klemm(b) * .92, starr); const k = klemm(b) * 6, i = Math.min(5, Math.floor(k));
  /* Kinn und Wange gehen mit dem Unterschnabel auf */ if (k > 5.9 && p[0] > 7.5) { const dy = p[1] - spalt(p[0]), u = seite === undefined ? dy < 0 : seite < 0; return [6, 7, kiefer(p[0], u, Math.abs(dy)) * auf(5.9, 6, k) * auf(28.8, 30.2, p[1] + .4 * (p[0] - 8))]; }
  return [i, i + 1, k - i];
}
const K = { SK, WINKEL, spalt, kiefer, feld, normal, rumpf, kopf, bein, lage, knochen, bogen, KISTE };

/* ==================== 2. Kopf: Auge, Schnabel mit Wachshaut, Mundwinkel, Rachen, Zunge, Lidring ==================== */
const GELB = [240, 196, 40], HORN = [66, 74, 88], SPITZ = [22, 23, 27];
/* Auge: sitzt unter dem Wulst, schaut seitlich nach vorn */
function auge(feld, normal) { const x = 7.75, y = 33.8; let z = 5; while (feld([x, y, z]) > 0) z -= .01; const n = normal([x, y, z]), N = V.e([n[0] * .6 + .33, n[1] * .4 - .02, n[2]]), r = 1.06; return { ort: [x, y, z], n: N, m: V.p([x, y, z], N, -.80), r, iris: [64, 41, 27], pupille: .56 }; }
/* Oberschnabel: Firstlinie und Schneide von der Seite, halbe Breite. Bis t = .45 gelbe Wachshaut */
const FIRST = [[10.4, 33.38], [11.05, 33.46], [11.5, 33.27], [11.97, 32.85], [12.32, 32.18], [12.44, 31.45], [12.2, 30.6]], KANTE = [[10.3, 31.98], [10.85, 31.86], [11.25, 31.7], [11.65, 31.5], [11.93, 31.27], [12.12, 31.05], [12.16, 30.58]], BREIT = [[.74], [.70], [.61], [.49], [.35], [.20], [.025]];
const UNTEN_O = [[10.2, 31.96], [10.8, 31.82], [11.3, 31.64], [11.7, 31.48]], UNTEN_U = [[10.2, 31.5], [10.8, 31.38], [11.3, 31.33], [11.65, 31.4]], UNTEN_B = [[.58], [.47], [.32], [.10]];
function schnabel(feld, normal) {
  const M = { P: [], N: [], C: [], K: [], D: [] };
  const gitter = B.gitter(M); /* gitter(Punkte zeilenweise, Spalten, Farbe(p, i), Knochen, Mitte(i) für die Richtung der Normalen) */
  { const P = [], W = 33, H = 56, m = []; for (let i = 0; i < H; i++) { const u = i / (H - 1) * 6, f = kurve(FIRST, u), k = kurve(KANTE, u), b = kurve(BREIT, u)[0]; for (let j = 0; j < W; j++) { const a = Math.PI * j / (W - 1), s = Math.sin(a), c = Math.cos(a), e = Math.pow(s, .8), z = b * Math.sign(c) * Math.pow(Math.abs(c), .72); /* Wachshaut etwas aufgewölbt */ const w = 1 + .05 * auf(2.6, 2.1, u) * auf(.0, .6, u); P.push([mi(k[0], f[0], e), mi(k[1], f[1], e * w), z * w]); m.push([mi(k[0], f[0], .3), mi(k[1], f[1], .3), 0]); } }
    gitter(P, W, (p, i) => { const u = Math.floor(i / W) / (H - 1) * 6, j = i % W, a = Math.PI * j / (W - 1), g = 1.2 + 1.35 * Math.sin(a) ** .7; /* Nasenloch */ let c = V.mi(HORN, SPITZ, auf(2.6, 4.4, u)); c = V.mi(GELB, c, auf(g - .20, g + .20, u)); return c; }, 6, i => m[i]); }
  /* Nasenloch: schräges dunkles Oval, in die Wachshaut gedrückt */
  for (const s of [1, -1]) { let k = 0, e = 9; M.P.forEach((p, i) => { const d = p[2] * s < .2 ? 9 : Math.hypot(p[0] - 11.28, p[1] - 32.72); if (d < e) { e = d; k = i; } }); const o = M.P[k], n = M.N[k], X = V.e(V.p([.85, .52, 0], n, -V.k([.85, .52, 0], n))), Y = V.x(n, X), P = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 17; j++) { const a = 2 * Math.PI * j / 16, q = i / 3; P.push(V.p(V.p(V.p(o, X, .19 * q * Math.cos(a)), Y, .11 * q * Math.sin(a)), n, .035 - .05 * q * q)); } gitter(P, 17, (p, i) => V.mi([30, 20, 10], [120, 88, 18], auf(.6, 1, Math.floor(i / 17) / 3)), 6, () => V.p(o, n, -1)); }
  { const P = [], W = 15, H = 14, m = []; for (let i = 0; i < H; i++) { const u = i / (H - 1) * 3, o = kurve(UNTEN_O, u), k = kurve(UNTEN_U, u), b = kurve(UNTEN_B, u)[0]; for (let j = 0; j < W; j++) { const a = Math.PI * j / (W - 1), e = Math.pow(Math.sin(a), .75); P.push([mi(o[0], k[0], e), mi(o[1], k[1], e), b * Math.cos(a)]); m.push([o[0], o[1], 0]); } } gitter(P, W, p => V.mi(V.m(GELB, .9), HORN, auf(10.7, 11.0, p[0])), 7, i => m[i]);
  }
  /* Mund wie auf den Fotos: ein durchgehender gelber Wulst läuft oben vom Schnabel zum Winkel und unten zurück. Dahinter ein hohler Rachen, Dach am Schädel, Boden am Kiefer, hinten im Schlund treffen sie sich */
  const VORN = 11.0, lippe = (x, unten) => { let z = 4.5; const y = spalt(x); while (feld([x, y, z]) > 0 && z > .2) z -= .01; const s = kurve(unten ? UNTEN_B : BREIT, klemm(unten ? (x - 10.2) / .5 : (x - 10.35) / .45, 0, unten ? 3 : 6))[0]; return mi(z, s, auf(9.9, 10.5, x)); };
  for (const s of [1, -1]) { const H = 61, W = 11, P = [], m = [], kn = []; for (let i = 0; i < H; i++) { const e = i / (H - 1) * 2 - 1, u = e > 0, t = Math.abs(e), x = WINKEL + (VORN - WINKEL) * t ** 1.5, w = Math.PI / 2 * (1 + Math.sign(e) * auf(0, 1.0, x - WINKEL)), y = spalt(x), z = lippe(x, u), n = V.e(V.mi(normal([x, y, z]), [0, 0, 1], auf(9.9, 10.5, x))), r = mi(.125, u ? .11 : .085, auf(0, .7, t)) * Math.sqrt(Math.max(.004, 1 - t ** 6)), auss = [Math.cos(w) * .12 - Math.sin(w), Math.cos(w), 0], A = V.e(V.p(auss, n, -V.k(auss, n))), c = V.p(V.p([x, y, z], n, .07 * (1 - .6 * auf(9.9, 10.6, x))), A, r * .7);
      for (let j = 0; j < W; j++) { const a = 2 * Math.PI * j / (W - 1), p = V.p(V.p(c, A, r * Math.cos(a)), n, r * .8 * Math.sin(a)); P.push([p[0], p[1], s * p[2]]); m.push([c[0], c[1], s * c[2]]); kn.push(6 + kiefer(x, u)); } } gitter(P, W, (p, i) => { const e = Math.abs(Math.floor(i / W) / (H - 1) * 2 - 1); return V.mi([226, 184, 92], [236, 188, 40], auf(0, .5, e)); }, kn, i => m[i]); }
  for (const u of [false, true]) { const H = 26, W = 13, P = [], m = [], kn = [], hinten = 7.5, vorn = u ? 11.55 : 11.9; for (let i = 0; i < H; i++) { const x = mi(hinten, vorn, i / (H - 1)), y = x > 11 ? kurve(u ? UNTEN_O : KANTE, klemm(u ? (x - 10.2) / .5 : x < 11.25 ? 1 + (x - 10.85) / .4 : x < 11.65 ? 2 + (x - 11.25) / .4 : 3 + (x - 11.65) / .28, 0, u ? 3 : 6))[1] : spalt(x), z = x < WINKEL ? lippe(WINKEL, u) * Math.sqrt(klemm((x - hinten) / (WINKEL - hinten))) : x > VORN ? kurve(u ? UNTEN_B : BREIT, klemm(u ? (x - 10.2) / .5 : 1.5 + (x - 11.05) / .4, 0, u ? 3 : 6))[0] * .94 : lippe(x, u) * .985;
      for (let j = 0; j < W; j++) { const q = j / (W - 1) * 2 - 1, wo = .34 * (1 - q * q) * auf(hinten, 8.9, x) * (u ? mi(1, .12, auf(9.0, 10.0, x)) : 1) * auf(vorn, 10.6, x); P.push([x, y + (u ? -.8 * wo : wo), z * q]); m.push([x, y + (u ? -3 : 3), 0]); { const xi = x - .95 * (1 - q * q); kn.push(6 + (xi < WINKEL ? .5 : kiefer(xi, u))); } } }
    gitter(P, W, p => V.mi([66, 34, 30], u ? [168, 94, 86] : [150, 84, 74], auf(9.0, 11.2, p[0])), kn, i => V.p(M0(P[i]), m[i], 0)); function M0(p) { return [p[0], p[1] + (u ? -3 : 3), p[2]]; } }
  /* Zunge */ { const H = 12, W = 9, P = [], m = []; for (let i = 0; i < H; i++) { const t = i / (H - 1), x = mi(9.3, 11.1, t), b = .27 * Math.sqrt(Math.max(0, 1 - t ** 5)) + .01, y = spalt(x) - .14 * (1 - t) - .03; for (let j = 0; j < W; j++) { const a = Math.PI * j / (W - 1); P.push([x, y + .11 * Math.sin(a) - .03 * Math.sin(a) ** 6, b * Math.cos(a)]); m.push([x, y - .5, 0]); } } gitter(P, W, p => V.mi([120, 56, 52], [212, 132, 122], auf(9.3, 10.4, p[0])), 7, i => m[i]); }
  /* Lider: Hautring vom Augapfel bis unter die Federn. Unten schmaler graugelber Saum, oben dunkel und vorgewölbt, nach vorn gesenkt */
  const A = auge(feld, normal); for (const s of [1, -1]) { const n = [A.n[0], A.n[1], s * A.n[2]], X = V.e(V.x([0, 1, 0], n)), Y = V.x(n, X), vs = Math.sign(X[0]), W = 12, H = 57, P = [], m = [], f = []; for (let i = 0; i < H; i++) { const a = 2 * Math.PI * i / (H - 1), si = Math.sin(a), co = Math.cos(a), o1 = auf(-.05, .6, si), d = V.p(V.m(X, co * .76), Y, si * mi(.68, .50, auf(-.2, .4, si)) - co * vs * .09), rho = V.l(d), h = Math.sqrt(A.r ** 2 - rho ** 2), c = [A.m[0], A.m[1], s * A.m[2]], e = V.e(d); for (let j = 0; j < W; j++) { const t = j / (W - 1), br = mi(.13, .20, o1), k = klemm(t / .5) , aus = t < .5 ? br * k : br + (t - .5) * .7, hoch = h - .06 + mi(.10, .145, o1) * Math.sin(Math.PI * .5 * Math.min(1, k * 1.6)); let p = V.p(V.p(c, e, rho + aus), n, hoch); if (t > .5) { let g = [p[0], p[1], Math.abs(p[2])]; for (let q = 0; q < 3; q++) g = V.p(g, normal(g), -feld(g) - .10); g[2] *= s; p = V.mi(p, g, auf(.5, .85, t)); } P.push(p); m.push(c); f.push(V.mi(V.mi([134, 124, 98], [50, 38, 32], o1), V.mi([96, 86, 78], [60, 46, 39], o1), auf(.25, .55, t))); } } gitter(P, W, (p, i) => f[i], 6, i => m[i]); }
  return M;
}
/* Stellen ohne Federn: Auge, Mundspalt und im Schnabel */
const imSchnabel = p => { if (p[0] < 10.55) return false; const u = klemm((p[0] - 10.4) / .55, 0, 3); return p[0] > 11.75 || p[1] < kurve(FIRST, u)[1] - .02 && p[1] > 31.6 && Math.abs(p[2]) < kurve(BREIT, u)[0] + .02; };
const kahl = (p, A) => Math.hypot(p[0] - A.ort[0], p[1] - A.ort[1], Math.abs(p[2]) - A.ort[2]) < (p[1] > A.ort[1] + .2 ? .80 : .80) || imSchnabel(p) || p[0] > WINKEL - .1 && Math.abs(p[1] - spalt(p[0])) < .12;

/* ==================== 3. Kleingefieder: Länge, Strich und Farbe je Stelle, Farben sRGB 0 bis 255, abgelesen an den Fotos ==================== */
/* Kopffedern, x und y vom Auge aus in cm */
function kopffarbe(p, n, A, z, r) {
  const x = p[0] - A.ort[0], y = p[1] - A.ort[1], a = Math.hypot(x, y), q = Math.abs(p[2]);
  /* kühles Schokobraun, fein gestrichelt: dunkler Schaft, wenig hellerer Rand */
  let c = V.mi([87, 67, 57], [132, 107, 90], z * z), rand = V.mi([120, 101, 86], [148, 127, 108], z * z), randb = z > .7 ? .10 : 0, typ = 1, mc = [58, 43, 37], w = 1.3, franse = .92, breit = .19, heb = .16;
  c = V.mi(c, [146, 116, 94], auf(.45, .75, r) * auf(.35, .8, z) * .6);
  /* Zügel: grauweiße Borstenfedern zwischen Auge und Schnabel, unter dem Auge auslaufend */
  const zuegel = auf(.3, 1.3, x) * auf(.70, -.25, y + .06 * x + (z - .5) * .9) * auf(-2.0, -1.5, y), wange = auf(-1.0, .2, x) * auf(-.4, -.8, y) * auf(-2.0, -1.4, y);
  const kinn = auf(-1.7, -2.3, y) * auf(-2.6, .2, x + .3 * y + 1); c = V.mi(c, z < .42 ? [168, 152, 132] : z < .7 ? [128, 108, 90] : [92, 72, 60], kinn * .9); if (kinn > .4) { randb = 0; typ = z < .42 ? 0 : 1; breit = .15; }
  /* dunkler Strich über und hinter dem Auge */ const strich = Math.max(auf(.42, .1, Math.abs(y - .85 - .03 * x)) * auf(-3.4, -1.2, x) * auf(1.7, .9, x), auf(.75, .3, Math.abs(y - .15 - .12 * x)) * auf(-4.2, -2.4, x) * auf(-.4, -.8, x)); c = V.mi(c, [50, 37, 31], strich * .9); if (strich > .3) randb = 0;
  /* heller Überaugenstreif */ const ueber = auf(.45, .1, Math.abs(y - 1.55 - .02 * x)) * auf(-3.5, -1.5, x) * auf(3, 1.8, x); c = V.mi(c, [150, 122, 100], ueber * .4);
  const hof = auf(1.45, 1.0, a) * (1 - strich); c = V.mi(c, [120, 110, 102], hof * .7); if (hof > .3) { typ = 0; randb = 0; }
  const hell = Math.max(zuegel, wange * .5); c = V.mi(c, V.mi([92, 83, 77], V.mi([134, 126, 119], [174, 166, 157], auf(1.4, 3, x)), z * (.6 + .4 * auf(.6, -.4, y))), hell * .85); if (hell > .35) { typ = 0; randb = 0; franse = .95; breit = .17; heb = .15; }
  /* Stirn: helle Ansätze an der Wachshaut */ const stirn = auf(2.5, 3.1, x) * auf(.3, .8, y); c = V.mi(c, [176, 160, 146], stirn * (z > .5 ? .7 : .15));
  /* Fotos kühler: Rot herausnehmen */ const kuehl = c => { const k = klemm((c[0] - c[2]) / c[0] * 3.2); return [c[0] * (1 - .02 * k), c[1] * (1 + .012 * k), c[2] * (1 + .02 * k)]; }; c = V.mi(kuehl(c), [196, 188, 176], .65); rand = V.mi(kuehl(rand), [214, 208, 198], .5); mc = kuehl(mc);
  return { c, rand, randb, typ, mc, w, franse, breit, heb, kehle: kinn };
}
/* wo auf dem Vogel: u Lage auf der Achse (0 Schwanz, 8 Kopf), v 1 Rücken bis -1 Bauch, bein 0 bis 1 */
function wo(p, n) { const s = lage(p), x = p[0] - s.c[0], y = p[1] - s.c[1], b = x * s.n[0] + y * s.n[1], r = Math.hypot(b, p[2]) || 1, se = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, se), amBein = p[1] < 17 ? auf(.6, .1, d) * auf(-.4, .4, rumpf(p)) : 0; return { u: s.u, v: b / r, bein: amBein, t, kopf: auf(1.1, .2, kopf(p)) * auf(29.5, 31, p[1] + .3 * (p[0] - 6)), s }; }
const laenge = (p, n, A) => { const w = wo(p, n), schn = Math.hypot(p[0] - 11.2, p[1] - 32.7, p[2]); let L = linear([[0, 3.6], [1.5, 3.6], [3, 3.1], [4.5, 2.9], [5.5, 2.6], [6.4, 2.1], [7.2, 1.6], [8, 1.35]], w.u); L = mi(L, linear([[0, .36], [1.6, .48], [3, .78], [4.4, 1.15], [8, 1.7]], schn), w.kopf); L = mi(L, mi(3.4, 2.7, w.t), w.bein); L *= 1 + .35 * auf(.5, 1.3, spalt(p[0]) - p[1]) * auf(30, 30.8, p[1]) * auf(7.8, 8.6, p[0]); /* Kinnfedern lang, sie decken den Übergang zur Kehle */ /* ganz vorn unter dem Schnabel kurz, sonst hängen sie bei offenem Schnabel frei in der Luft */ L = mi(L, Math.min(L, .55), auf(8.9, 9.7, p[0]) * auf(.1, .4, spalt(p[0]) - p[1]) * auf(27.5, 28.5, p[1])); const a = Math.hypot(p[0] - A.ort[0], p[1] - A.ort[1], Math.abs(p[2]) - A.ort[2]); return mi(Math.min(L, .42), L, auf(1, 2, a)); };
const abstand = p => p[1] < 13 && p[0] > -9 && bein(p, p[2] < 0 ? -1 : 1)[0] < .4 ? .21 : mi(.298, .175, auf(30, 32, p[1]));
function strich(p, n, A) {
  const w = wo(p, n), s = w.s; let d = V.m(s.t, -1); if (w.kopf > 0) { const x = V.e([p[0] - 11.6, p[1] - 32.7, p[2]]); d = V.e(V.mi(d, V.p(x, [-.1, -.25, 0]), w.kopf)); }
  /* Bauchfedern fallen etwas nach unten */ if (w.v < 0 && w.u > 1.5) d = V.p(d, [0, -.25, 0]); if (w.bein > 0) d = V.mi(d, V.e(V.p(SK.FERSE.map((x, i) => i === 2 ? x * Math.sign(p[2] || 1) : x), [SK.KNIE[0], SK.KNIE[1], SK.KNIE[2] * Math.sign(p[2] || 1)], -1)), w.bein); if (w.bein > 0) d = V.p(d, [-.1, -.7, 0], w.bein * auf(.1, .8, w.t));
  const e = [p[0] - A.ort[0], p[1] - A.ort[1], p[2] - Math.sign(p[2] || 1) * A.ort[2]], l = V.l(e); d = V.p(V.e(d), V.e(e), .8 * auf(1.9, .8, l) * auf(.75, .1, e[1] / l)); d = V.e(V.p(d, n, -V.k(d, n)));
  /* am Mundspalt streichen die Federn an der Lippe entlang, keine hängt in die Öffnung */ const dy = p[1] - spalt(p[0]); if (p[0] > WINKEL - .5 && p[0] < 11 && Math.abs(dy) < 1.1) { const weg = V.p([0, Math.sign(dy), 0], n, -n[1] * Math.sign(dy)), e = V.e(weg), hin = V.k(d, e); if (hin < .12) d = V.p(d, e, (.12 - hin) * auf(1.1, .35, Math.abs(dy))); }
  return V.e(d);
}
const DUNKEL = [92, 58, 40], BRAUN = [152, 92, 56], HELL = [186, 138, 96], CREME = [222, 206, 180], WEISS = [238, 232, 218], ROST = [120, 101, 84];
/* Weg entlang der Achse in cm, damit die Bauchbänder benachbarter Federn aneinander anschließen */
const BAND = 1 / .82, weg = p => { const { s } = wo0(p), x = (p[0] - s.c[0]) * s.t[0] + (p[1] - s.c[1]) * s.t[1]; return linear([[0, 0], [1, 2.8], [2, 6.4], [3, 10.5], [4, 15.2], [5, 19.6], [6, 23.4], [8, 28.7]], s.u) + x; }, wo0 = p => ({ s: lage(p) });
const bauchband = p => { const s = -weg(p) * BAND + (rausch(p[0] * .5, p[1] * .5 + 7, p[2] * .5 + 20) - .5) * 1.3; return 2 + (s - Math.floor(s) - .5) * .8; };
function farbe(p, n, A, zz) {
  const w = wo(p, n), r = rausch(p[0] * .55 + 9, p[1] * .55, p[2] * .55 + 40), z = zz();
  if (w.kopf > .5) return kopffarbe(p, n, A, z, r);
  /* Kopfbraun läuft in den Nacken aus */ const nk = auf(25.5, 31, p[1]) * auf(-.35, .25, w.v); if (nk > 0 && rausch(p[0] * 3 + 5, p[1] * 3, p[2] * 3) < nk * 1.2 - .1) return { ...kopffarbe(p, n, A, z, r), breit: .36, franse: .7, randb: .12, kehle: 0 };
  const hose = w.bein > .35; if (hose) return { c: V.mi(V.m(DUNKEL, .92), BRAUN, z * z * .9), rand: ROST, randb: 0, franse: 1, breit: .22, heb: .26, fall: w.t > .6 ? -.02 : undefined };
  /* Steiß und Unterschwanzdecken: weißlich mit wenigen Querflecken */ if (w.v < -.25 && w.u < 1.7) return { c: V.mi(WEISS, CREME, z * .6), typ: 2.2, mc: [146, 124, 102], w: 2.4, franse: .8, breit: .36, heb: .1 };
  if (w.v > .30 - .12 * auf(5, 7, w.u)) { /* Oberseite */ const nack = auf(5.2, 6.8, w.u); return { c: V.mi(V.mi(DUNKEL, BRAUN, .35 + z * .5), BRAUN, nack * .5), rand: V.mi([128, 106, 86], ROST, nack), randb: mi(.16, .26, nack), franse: mi(.18, .5, nack), breit: .46, heb: .25 }; }
  /* Unterseite von oben nach unten: gestreifter Hals, dunkle Brust mit hellen Rändern, helles gebändertes Feld */
  const h = w.u + (r - .5) * 1.1 - .35 * w.v, band = auf(4.75, 4.15, h), hals = auf(5.4, 6.6, w.u), mitte = auf(.2, -.55, w.v);
  if (band > .5) { /* gebändert: Mitte hell, Flanken dunkler */ const fl = auf(-.75, -.15, w.v) * .85; return { c: V.mi(V.mi(CREME, [204, 180, 142], z), HELL, fl * .7), typ: bauchband(p), mc: V.mi(V.mi([88, 70, 57], CREME, .35 * auf(3.9, 4.5, h)), DUNKEL, fl), w: laenge(p, n, A) * BAND, franse: .6, breit: .50, heb: .14, kehle: 0 }; }
  const saum = auf(5.3, 4.7, h), hell = z < mi(.14 + .4 * saum, .22, hals) * (.3 + mitte); return { c: hell ? CREME : V.mi(DUNKEL, BRAUN, .3 + z * .8), typ: hell ? 5 : 4, mc: DUNKEL, w: hell ? 1.15 : 1, rand: V.mi(HELL, CREME, .15 + mitte * .8), randb: .08 + (.18 + .26 * saum) * mitte * zz() ** 1.7 * 1.25, franse: mi(.68, .8, hals), breit: mi(.36, .32, hals), heb: .14, kehle: hals };
}
/* Von Hand gesetzte Reihen, am Körper fest: Schulterfedern über dem Flügel, Unterschwanzdecken */
function reihen(feld, normal) {
  const R = [], T = V.e([-.727, -.694, 0]), O = [-T[1], T[0], 0], haft = p => { for (let i = 0; i < 6; i++) p = V.p(p, normal(p), -feld(p) * .8); return p; };
  const lege = (x, y, z, L, unten, spreiz, f) => { let p = [x, y, z]; if (unten === false) p = haft(p); else for (let i = 0; i < 8; i++) p = V.p(p, V.e([0, 1, 2].map(k => rumpf(p.map((x, j) => x + (j === k ? .1 : 0))) - rumpf(p.map((x, j) => x - (j === k ? .1 : 0))))), -rumpf(p) * .8); const n0 = V.e(V.p(V.m(O, unten === false ? -1 : 1), [0, 0, z * .28])), d = V.e(V.p(V.p(T, O, unten || 0), [0, 0, z * spreiz])), n = V.e(V.p(n0, d, -V.k(n0, d))); R.push([p, { d, n, L, fall: 0, f }]); };
  let k = 0; const z1 = () => (++k * .6180339) % 1;
  for (let r = 0; r < 8; r++) for (let i = 0; i < 7; i++) { const z = (i - 3.25 + (r % 2) * .5) * .72, w = 3.4 - r * .2, ph = 1.25 - .38 * w + (z1() - .5) * .2; lege(-12.9 + r * .85, 8.7 - r * .36, z * .74, 9.2 - r * .3, Math.min(r * .06, .24), .05, { c: V.mi(WEISS, CREME, z1() * .7), typ: 2 + (ph - Math.floor(ph) - .5) * .8, mc: [146, 124, 102], w, randb: 0, franse: .8, breit: .25, heb: .16 }); }
  for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) { const z = (i - 3 + (r % 2) * .5) * .66; lege(-12.4 + r * 1.1, 14 + r * 1.2, z, 6 - r * .5, false, .06, { c: V.mi(DUNKEL, BRAUN, z1()), typ: 0, rand: ROST, randb: .13, franse: .35, breit: .26, heb: .08 }); }
  return R;
}

/* ==================== 4. Flügel und Schwanz ==================== */
/* Jede Feder hat eine gefaltete Lage auf der Körperseite und eine offene Lage in der Flügelfläche.
   gefaltet: u nach hinten entlang der Flügelachse, w quer nach oben, beides cm auf der Hülle, h Höhe darüber
   offen:    X nach hinten, Y nach außen ab Schulter, Winkel phi (0 = nach hinten, 90 = nach außen)
   FEDERN: g Gruppe (0 Handschwinge, 1 Armschwinge, 6 Schirmfeder, 2 Decke oben, 3 Unterflügel, 5 Daumenfittich), z gefaltet, o offen, B halbe Breite, finger 1 = gefingert */
const ACHSE0 = [3.4, 24.5], AD = [-.750, -.661], AN = [-.661, .750]; /* Achse des angelegten Flügels: Bug, nach hinten, nach oben */
/* Hülle des angelegten Flügels: Mitte, halbe Höhe und halbe Breite entlang der Achse */
const HM = [[-4, .1], [2, -.3], [8, -.55], [14, -.3], [19, .1], [24, .2], [32, -.8], [40, -2.0]], HH = [[-5, 2.6], [-3, 3.7], [-1, 4.7], [1, 5.4], [3, 5.9], [6, 6.2], [9, 6.3], [14, 5.7], [20, 4.5], [26, 3.4], [32, 2.75], [40, 2.4]], HB = [[-5, 2.6], [-3.5, 3.6], [-2, 4.8], [0, 6.5], [2, 7.4], [5, 7.8], [9, 7.5], [14, 6.5], [19, 5.2], [24, 4.1], [30, 3.2], [40, 2.5]];
const { quer } = Greif3d.huellen({ ACHSE0, AD, AN, HM, HH, HB }), tafel = Greif3d.tafel, wuerfel = B.wuerfel, G = Math.PI / 180;
const LANG = 1.15; /* offener Flügel: Faktor auf die Weite */
const ELLE = [4.6, 9], HANDG = [-2, 19.5], SPITZE = [.2, 28.2];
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
  for (const f of F) { f.o.p = [f.o.p[0], f.o.p[1] * LANG]; f.o.L *= 1.02; }
  return F;
})();
/* Schulterfedern: am Rumpf fest, liegen über dem Flügel und schließen den Rücken. Oberschwanzdecken: decken Bürzel und Schwanzansatz */
const SCHULTER = (() => { const S = []; for (let r = 0; r < 7; r++) for (let i = 0; i < 4; i++) { const k = r * 11 + i, f = (i + (r % 2) * .5) / 3.5, zt = [3.4, 5.7, 8.1, 10.7, 13.4, 16.3, 19.2][r] - f * [.2, .4, .7, 1.1, 1.6, 2.2, 2.6][r] + .5 * wuerfel(k, 11), Le = [4.8, 5.4, 6.0, 6.8, 7.8, 8.8, 9.6][r] * (1 + .06 * wuerfel(k, 12)), a = mi(1.50, .56, f) + .04 * wuerfel(k, 13); S.push({ a: [zt - Le, quer(Math.max(0, zt - Le), a + .03)], b: [zt, quer(Math.max(0, zt), a - .02)], h: [.5, .75, .88, .92, .92, .9, .85][r], B: [1.1, 1.2, 1.32, 1.42, 1.5, 1.55, 1.5][r] * (1 + .08 * wuerfel(k, 14)), r, i }); } return S; })();
const BUERZEL = (() => { const S = [], Y = [[8, 6.3], [12, 5.9], [16, 5.0], [20, 3.6], [24, 2.1], [30, .4]], Z = [[8, 6.2], [14, 5.0], [18, 3.7], [22, 2.9], [30, 2.6]], C = [[8, 0], [19, .4], [30, -1.6]], pt = (u, a) => { const c = tafel(C, u), y = c + (tafel(Y, u) - c) * Math.cos(a), z = tafel(Z, u) * Math.sin(a); return [ACHSE0[0] + AD[0] * u + AN[0] * y, ACHSE0[1] + AD[1] * u + AN[1] * y, z]; }; [[18, 27.6, 5], [14.6, 23.4, 5], [11.4, 19, 4]].forEach(([u0, u1, n], r) => { for (let i = 0; i < n; i++) { const a = ((i + .5) / n * 2 - 1) * 1.05, e = u1 - 1.6 * a * a + .3 * wuerfel(i, r + 20); S.push({ P: [pt(u0, a), pt((u0 + e) / 2, a * .97), pt(e, a * .9)], w: [[.4, 1, 1], [0, .4, .9], [0, 0, .35]][r], a, r, i, B: 1.75 }); } }); return S; })();
/* Schwanz: je Feder Winkel w (Grad), Wölbung dach und Höhe hoch, jeweils [zu, gefächert], Ansatz z, Länge L, halbe Breite B. s Seite, k Nummer von der Mitte */
const SCHWANZ = { richtung: [-.70, -.714, 0], oben: [-.714, .70, 0], federn: [...Array(12)].map((_, i) => { const s = i % 2 ? 1 : -1, k = Math.floor(i / 2), f = (k + .5) / 6; return { s, k, w: [s * f * 3.5, s * f * 62], z: s * f * 1.5, dach: [s * f * .95, s * f * .12], hoch: [.55 - k * .10 - f * f * .9 - (s > 0 ? .04 : 0), .55 - k * .10 - (s > 0 ? .04 : 0)], L: 21 + 9 * (k / 5) ** 1.6 /* Gabel: außen länger */, B: 1.95, bi: -.03, zz: (i * .37 + .2) % 1, sw: .012 }; }) };

/* ==================== 5. Farben und Muster der großen Federn (Schattierer, GLSL) und Kleinigkeiten ==================== */
/* muster setzt die Farbe c (linear, nicht sRGB). Zu haben: g Gruppe, ar Reihe/Art, i Nummer in der Gruppe, vE.y ebenso, z Zufall je Feder,
   x quer (-1 bis 1, außen positiv), ax = |x|, y entlang (0 Ansatz bis 1 Spitze), r Abstand vom Schaft im Umriss, kr Rand einschließlich Spitze,
   un Unterseite, vF.z gefingert, vL Länge, band(y, Anzahl, Breite, Zufall) Querbänder, hs(vec2) Zufall. Gruppe 4 ist der Schwanz */
const GLSL = {
  konst: `const vec3 DU=vec3(.050,.030,.020),BR=vec3(.20,.085,.040),HE=vec3(0.42,0.22,0.11),SW=vec3(.012,.010,.009),WE=vec3(.80,.74,.64),CR=vec3(.60,.47,.32);`,
  muster: `
  if(g<.5){/* Handschwingen */float fin=vF.z,ab=mix(.80,.50,fin);if(un){c=mix(WE*.98,WE*.66,.35*(1.-fin));c=mix(c,vec3(.26,.22,.18),band(y,8.5,.30,z)*(1.-fin*.75)*.75);c=mix(c,SW*2.2,smoothstep(ab-.03,ab+.05,y+.04*ax));c=mix(c,vec3(.10,.085,.075),step(0.,x)*.65*smoothstep(.2,.5,y)*fin);}else{c=mix(BR*.8,HE*.75,step(x,0.)*.35*(1.-smoothstep(.3,.7,y)));c=mix(c,DU*.7,band(y,8.,.36,z)*.7);c=mix(c,SW*1.3,smoothstep(ab-.25,ab+.08,y));}}
  else if(g<1.5||g>5.5){/* Armschwingen und Schirmfedern */if(un){c=mix(WE*.78,CR*.75,.28);c=mix(c,vec3(.17,.135,.105),band(y,6.5,.34,z)*.85);c=mix(c,DU*1.4,smoothstep(.80,.85,y));c=mix(c,WE*.8,smoothstep(.975,.995,y));}else{c=mix(BR*.62,BR*.95,.5+.5*sin(z*20.));c=mix(c,DU*.75,band(y,7.,.36,z)*mix(.75,.35,step(5.5,g)));c=mix(c,DU*.6,smoothstep(.84,.90,y)*.6);c=mix(c,HE*1.1,smoothstep(.90,.98,kr)*mix(.08,.70,smoothstep(.76,1.,y)));}}
  else if(g<2.5){/* Deckfedern: dunkle Mitte, seitlich braun, schmaler heller Saum nur um die runde Spitze */float k=clamp((ar-1.)/7.,0.,1.),h1=hs(vec2(z,3.)),h2=hs(vec2(z,8.));c=mix(DU*1.05,BR*.85,.15+.85*h1);c=mix(c,BR*1.5,smoothstep(.25,.95,r)*.55*smoothstep(.35,.9,y));if(ar<1.5)c=mix(DU*.9,DU*1.3,r);float sa=mix(.10,.15,k)*mix(.7,1.4,h2),sp=max(r*.99*smoothstep(.45,.80,y),smoothstep(.60,1.,y));c=mix(c,HE*mix(1.35,.95,h2),smoothstep(1.-sa,1.-sa*.3,sp)*(ar<1.5?.4:mix(.45,.95,h2)));}
  else if(g<3.5){/* Unterflügeldecken, dunkler Fleck am Handgelenk */if(ar<.5){c=WE*.82;c=mix(c,vec3(.20,.15,.11),band(y,5.,.36,z)*.8);}else if(ar<4.5){c=mix(BR*1.1,HE*.72,hs(vec2(z,5.)));c=mix(c,CR*1.05,max(smoothstep(.55,.9,r),smoothstep(.75,.95,y))*.55);c=mix(c,CR*1.1,band(y,3.,.3,z)*.32);}else if(ar<5.5){c=mix(BR*.9,DU*.75,smoothstep(.2,.5,y));c=mix(c,WE*.7,smoothstep(5.5,8.,vE.y)*.6);}else c=mix(BR*1.2,CR,smoothstep(.6,.95,r)*.6);}
  else if(g<4.5){/* Schwanz */float b=band(y*vL/20.4,10.5,.40,z*.3);if(un){c=mix(WE*.80,CR*.7,.22);c=mix(c,vec3(.20,.155,.12),b*.8*smoothstep(.05,.2,y));c=mix(c,vec3(.09,.066,.05),smoothstep(.84,.87,y));}else{c=mix(HE*.62,BR*1.3,.3+.4*ax);c=mix(c,DU*.95,b*.85);c=mix(c,DU*.7,smoothstep(.86,.89,y));}c=mix(c,CR*.7,smoothstep(.975,.995,y));}
  else if(g<5.5)c=un?DU*1.6:mix(DU*.9,BR*.8,r);
`,
  schaft: [.55, .48, .38], bauch: [.24, .165, .105] /* angelegte Schenkel im Flug */, lid: [[.040, .028, .021], [.115, .082, .060]],
  rund: [.30, .24, .42, .45, .13, .35] /* wie rund die Spitze je Gruppe 0 bis 5 */, kerbe: [.60, .56, .56, .72, .80] /* Fingerfedern: Außenfahne, Innenfahne, Kerbe von, bis, Spitze */, atem: [28, 20]
};

/* ==================== 6. Beine, Rumpfform im Flug, Verhalten ==================== */
const BEIN = { farbe: [222, 164, 42], kralle: [24, 24, 28], knie: .55, lauf: [.56, .10, .16] /* Halbmesser, Zugabe oben, unten */, sohle: .42,
  zehen: [[.56, 3.1], [0, 4.0], [-.60, 3.0]] /* [Winkel, Länge] */, zehR: [.50, .33, .08], hinten: [2.1, 2.1] /* Zehe, Kralle */, krallen: [1.6, 1.7, 1.9], krallR: [.29, .02],
  befiedert: null /* Adler, Bartgeier: { bis: .6, reihen: 6, rund: 9, L: 2.4, B: .7, dick: .7 }, Farbe dazu in GLSL.lauf (linear) */ };
/* Rumpf im Flug: je Achsenpunkt Faktor [oben, unten, seitlich], beuge: wie stark die Kehlseite beim Beugen nachgibt. knieFlug [zurück, hoch, enger], laufFlug: Lauf kürzer */
const FORM = { schmal: [[.92, .80, .84], [.84, .66, .78], [.80, .62, .76], [.78, .64, .77], [.78, .68, .79], [.80, .74, .77], [.86, .80, .74], [.94, .90, .80], [1, 1, .96]], beuge: [0, 0, 0, .06, .20, .40, .50, .40, 0], knieFlug: [4.2, 4.2, .42], laufFlug: .38 };
/* Verhalten: nur was vom Mäusebussard abweicht, alle Schlüssel stehen oben in js/greif3d-leben.js (VH) */
const VH = { schlag: 2.2 };

return {
  name: "Rotmilan", laenge_cm: 63, spannweite_cm: 160, mcm: .2609 /* Maß der App je echtem cm, aus der .v3d des Baukastens */, saat: 20261231,
  /* was die App von jedem großen Vogel wissen will (js/nah-vogel3d.js, js/vogelschau-buehne.js), in Bauplan-cm */
  app: { bau: "greif", box: [[-31, 12.6], [-6, 36.9]] /* lange Gabel: weiter nach hinten und unten */, mitte: [0, 20.7, 0], stand: [-.4, 0, 3.5], spann: 70, schwanz: 27, wesen: { gleiten: .8, gewichte: { ruetteln: 1 } } },
  K, auge, schnabel, kahl, GF: { laenge, abstand, strich, farbe, reihen },
  haut: { h: .42 /* Maschenweite */, tief: p => -.16 - .5 * auf(20, 24, p[1]) * auf(31, 28.5, p[1]) /* Haut so weit unter die Federn */ },
  mund: { yMin: 29 /* darunter nie Mundspalt */, innen: (x, y) => x >= 10.7 && y <= 32.5 && y >= 30 /* hier keine Haut, da ist der Schnabel */, kehlAb: 7 },
  fl: { ACHSE0, AD, AN, HM, HH, HB, FEDERN, SCHULTER, BUERZEL, p: { hand: [-2, 19.5 * LANG], knick: [17.5 * LANG, 20.5 * LANG], hd: 19.8 * LANG, NY: 35, wink: [14, 29], twist: 30, wende: [11.5, 25] } /* Maße des offenen Flügels, siehe FP in js/greif3d.js */ },
  sw: SCHWANZ, glsl: GLSL, bein: BEIN, form: FORM, vh: VH, haken: {},
  schatten: { r: [27, 64], mitte: [[-5, 17], [0, 22]] },
  kopfExtra: {},
  ansichten: {}
};
};

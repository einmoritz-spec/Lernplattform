/* Fischadler: nach dem Mäusebussard gebaut (node form.js fischadler, siehe ../NEUES_MODELL.md). Schlank, oben dunkelbraun, unten weiß, dunkle Augenbinde bis in den Nacken,
   kleine Haube, gelbes Auge, langer schmaler gewinkelter Flügel, kurzer Schwanz, nackte blaugraue Läufe. Maße in Bauplan-cm (der Vogel ist 54 lang), Blick +x, oben +y, rechte Seite +z. */
"use strict";
const { klemm, mi, auf, V, kurve, tafel: linear, rausch } = require("../rechnen.js"), B = require("../bau.js"), { kugel, kegel, weich } = B;
require("../../../js/greif3d.js"); /* Greif3d: Hüllentafeln wie im Browser */
module.exports = kleid => {
/* Der Kopf wird in den Maßen des Bussardkopfs gezeichnet ("b-Maße", Mitte 7.5|33) und dann an seinen Platz gesetzt: KL = Ort und Größe */
const KL = { x: 7.15, y: 32.25, s: .95 };
const kx = x => KL.x + KL.s * (x - 7.5), ky = y => KL.y + KL.s * (y - 33), kw = p => [kx(p[0]), ky(p[1]), KL.s * p[2]], bx = x => 7.5 + (x - KL.x) / KL.s, by = y => 33 + (y - KL.y) / KL.s, kb = p => [bx(p[0]), by(p[1]), p[2] / KL.s];

/* ==================== 1. Körper: Form als Abstandsfeld (unter 0 ist innen), Gelenke, Knochenbindung ==================== */
/* Maße vom Seitenfoto (27 Bildpunkte je cm, Vogel 54 cm). Achse vom Schwanzansatz bis zum Hinterkopf: [x, y, Halbmesser oben (Rücken), unten (Bauch), seitlich]. Immer 9 Punkte */
const ACHSE = [[-12.4, 11.9, 1.3, 2.4, 1.9], [-10, 13.4, 2.4, 3.9, 3.1], [-7, 15.3, 3.7, 5.2, 4.3], [-3.6, 17.7, 5.0, 6.0, 5.3], [0, 20.7, 6.1, 6.2, 6.0], [2.9, 24, 6.2, 5.9, 5.9], [4.6, 27.3, 5.0, 4.3, 4.6], [5.6, 30.0, 4.0, 3.3, 3.6], [6.4, 31.9, 3.0, 2.7, 2.9]];
/* Gelenke. HALS: Hals von A (Rumpf) bis H (Schädel), in js/greif3d.js als Bogen nachgerechnet */
const SK = { HUEFTE: [-2.2, 15.4], KNIE: [-.6, 13.6, 4.5], FERSE: [-3.6, 7.0, 3.6], FUSS: [-.4, .75, 3.4], HALS_A: [2.9, 24], HALS_TA: [.50, .866], HALS_H: [6.2, 31.4], HALS_TH: [.28, .96], SCHWANZ: [-11.6, 12.3], KIEFER: [kx(7.75), ky(32.25)], SCHNABEL: [kx(12.6), ky(30.0)], ACHSE: ACHSE.map(a => a.slice(0, 2)) };
const { lage, rumpf } = B.achse(ACHSE);
/* unter dem Auge läuft das Gesicht zum Schnabel hin schmal zu, Kopf und Kehle gemeinsam */
const schmalF = q => 1 + .9 * auf(7.1, 9.1, q[0]) * auf(32.9, 31.95, q[1]) * auf(27.4, 30.6, q[1]), schmal = p => [p[0], p[1], p[2] * schmalF(kb(p))];
/* Kopf: flacher runder Scheitel, Überaugenwulst, Wangen, nach vorn schmal in den Schnabel */
function kopf0(p) { const q = [p[0], p[1], Math.abs(p[2])];
let d = kugel(p, [6.2, 33.05, 0], [3.8, 2.65, 3.15], -.05); d = weich(d, kugel(p, [6.0, 32.1, 0], [3.2, 2.5, 3.45], -.1), 1.2); d = weich(d, kugel(p, [8.7, 33.0, 0], [2.4, 1.8, 1.45], -.36), 1.2);
  d = weich(d, kegel(p, [9.2, 32.5, 0], [11.0, 32.45, 0], 1.4, .55)[0], .8); d = weich(d, kegel(q, [9.6, 34.0, 1.1], [7.0, 34.45, 2.3], .30, .30)[0], .7);
  /* Mulde vor und um das Auge */ d = -weich(-d, kugel(q, [8.9, 33.35, 3.5], [2.2, 1.05, 1.5], 0), .8); return d; }
const kopf = p => { const q = kb(p); return KL.s * kopf0([q[0], q[1], q[2] * schmalF(q)]); };
const bein = (p, s) => kegel(p, [SK.KNIE[0] - 1.2, SK.KNIE[1] + .6, SK.KNIE[2] * s * .90], [SK.FERSE[0] - .5, SK.FERSE[1] + .2, SK.FERSE[2] * s], 2.9, 1.3);
const genau = p => { let d = rumpf(schmal(p)); if (by(p[1]) > 26) d = weich(d, kopf(p), 1.6 * KL.s); if (p[1] < SK.HUEFTE[1] + 4.6) for (const s of [1, -1]) d = weich(d, bein(p, s)[0], 1.5); return d; };
const KISTE = [[-15, 13], [3.5, 38.5], [-9.5, 9.5]], { feld, normal } = B.feld(genau, KISTE);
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
const GELB = [110, 124, 142] /* blaugraue Wachshaut */, HORN = [38, 40, 48], SPITZ = [14, 15, 18];
/* Auge: sitzt unter dem Wulst, schaut seitlich nach vorn */
const feldB = feld0 => p => feld0(kw(p)) / KL.s, normalB = n0 => p => n0(kw(p));
function auge(feld, normal) { const A = augeB(feldB(feld), normalB(normal)); return { ...A, ort: kw(A.ort), m: kw(A.m), r: A.r * KL.s }; }
function augeB(feld, normal) { const x = 7.9, y = 33.75; let z = 5; while (feld([x, y, z]) > 0) z -= .01; const n = normal([x, y, z]), N = V.e([n[0] * .6 + .33, n[1] * .4 - .02, n[2]]), r = .80; return { ort: [x, y, z], n: N, m: V.p([x, y, z], N, -.80), r, iris: [236, 204, 40], pupille: .38 }; }
/* Oberschnabel: Firstlinie und Schneide von der Seite, halbe Breite. Bis t = .45 gelbe Wachshaut */
const FIRST = [[10.3, 33.2], [10.95, 33.28], [11.55, 33.12], [12.2, 32.65], [12.62, 31.85], [12.6, 30.95], [12.18, 30.08]], KANTE = [[10.2, 31.95], [10.8, 31.8], [11.3, 31.65], [11.7, 31.45], [12.0, 31.2], [12.2, 30.82], [12.13, 30.12]], BREIT = [[.70], [.66], [.57], [.46], [.33], [.19], [.02]];
const UNTEN_O = [[10.2, 31.96], [10.8, 31.82], [11.3, 31.64], [11.7, 31.48]], UNTEN_U = [[10.2, 31.5], [10.8, 31.38], [11.3, 31.33], [11.65, 31.4]], UNTEN_B = [[.58], [.47], [.32], [.10]];
function schnabel(feld0, normal0) {
  const feld = feldB(feld0), normal = normalB(normal0);
  const M = { P: [], N: [], C: [], K: [], D: [] };
  const gitter = B.gitter(M); /* gitter(Punkte zeilenweise, Spalten, Farbe(p, i), Knochen, Mitte(i) für die Richtung der Normalen) */
  { const P = [], W = 33, H = 56, m = []; for (let i = 0; i < H; i++) { const u = i / (H - 1) * 6, f = kurve(FIRST, u), k = kurve(KANTE, u), b = kurve(BREIT, u)[0]; for (let j = 0; j < W; j++) { const a = Math.PI * j / (W - 1), s = Math.sin(a), c = Math.cos(a), e = Math.pow(s, .8), z = b * Math.sign(c) * Math.pow(Math.abs(c), .72); /* Wachshaut etwas aufgewölbt */ const w = 1 + .05 * auf(2.6, 2.1, u) * auf(.0, .6, u); P.push([mi(k[0], f[0], e), mi(k[1], f[1], e * w), z * w]); m.push([mi(k[0], f[0], .3), mi(k[1], f[1], .3), 0]); } }
    gitter(P, W, (p, i) => { const u = Math.floor(i / W) / (H - 1) * 6, j = i % W, a = Math.PI * j / (W - 1), g = 1.2 + 1.35 * Math.sin(a) ** .7; /* Nasenloch */ let c = V.mi(HORN, SPITZ, auf(2.6, 4.4, u)); c = V.mi(GELB, c, auf(g - .20, g + .20, u)); return c; }, 6, i => m[i]); }
  /* Nasenloch: schräges dunkles Oval, in die Wachshaut gedrückt */
  for (const s of [1, -1]) { let k = 0, e = 9; M.P.forEach((p, i) => { const d = p[2] * s < .2 ? 9 : Math.hypot(p[0] - 11.28, p[1] - 32.72); if (d < e) { e = d; k = i; } }); const o = M.P[k], n = M.N[k], X = V.e(V.p([.85, .52, 0], n, -V.k([.85, .52, 0], n))), Y = V.x(n, X), P = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 17; j++) { const a = 2 * Math.PI * j / 16, q = i / 3; P.push(V.p(V.p(V.p(o, X, .19 * q * Math.cos(a)), Y, .11 * q * Math.sin(a)), n, .035 - .05 * q * q)); } gitter(P, 17, (p, i) => V.mi([16, 18, 22], [70, 80, 96], auf(.6, 1, Math.floor(i / 17) / 3)), 6, () => V.p(o, n, -1)); }
  { const P = [], W = 15, H = 14, m = []; for (let i = 0; i < H; i++) { const u = i / (H - 1) * 3, o = kurve(UNTEN_O, u), k = kurve(UNTEN_U, u), b = kurve(UNTEN_B, u)[0]; for (let j = 0; j < W; j++) { const a = Math.PI * j / (W - 1), e = Math.pow(Math.sin(a), .75); P.push([mi(o[0], k[0], e), mi(o[1], k[1], e), b * Math.cos(a)]); m.push([o[0], o[1], 0]); } } gitter(P, W, p => V.mi(V.m(GELB, .95), HORN, auf(10.7, 11.0, p[0])), 7, i => m[i]);
  }
  /* Mund wie auf den Fotos: ein durchgehender gelber Wulst läuft oben vom Schnabel zum Winkel und unten zurück. Dahinter ein hohler Rachen, Dach am Schädel, Boden am Kiefer, hinten im Schlund treffen sie sich */
  const VORN = 11.0, lippe = (x, unten) => { let z = 4.5; const y = spaltB(x); while (feld([x, y, z]) > 0 && z > .2) z -= .01; const s = kurve(unten ? UNTEN_B : BREIT, klemm(unten ? (x - 10.2) / .5 : (x - 10.35) / .45, 0, unten ? 3 : 6))[0]; return mi(z, s, auf(9.9, 10.5, x)); };
  for (const s of [1, -1]) { const H = 61, W = 11, P = [], m = [], kn = []; for (let i = 0; i < H; i++) { const e = i / (H - 1) * 2 - 1, u = e > 0, t = Math.abs(e), x = BW + (VORN - BW) * t ** 1.5, w = Math.PI / 2 * (1 + Math.sign(e) * auf(0, 1.0, x - BW)), y = spaltB(x), z = lippe(x, u), n = V.e(V.mi(normal([x, y, z]), [0, 0, 1], auf(9.9, 10.5, x))), r = mi(.075, u ? .07 : .055, auf(0, .7, t)) * Math.sqrt(Math.max(.004, 1 - t ** 6)), auss = [Math.cos(w) * .12 - Math.sin(w), Math.cos(w), 0], A = V.e(V.p(auss, n, -V.k(auss, n))), c = V.p(V.p([x, y, z], n, .07 * (1 - .6 * auf(9.9, 10.6, x))), A, r * .7);
      for (let j = 0; j < W; j++) { const a = 2 * Math.PI * j / (W - 1), p = V.p(V.p(c, A, r * Math.cos(a)), n, r * .8 * Math.sin(a)); P.push([p[0], p[1], s * p[2]]); m.push([c[0], c[1], s * c[2]]); kn.push(6 + kiefer(x, u)); } } gitter(P, W, (p, i) => { const e = Math.abs(Math.floor(i / W) / (H - 1) * 2 - 1); return V.mi([26, 22, 22], [40, 44, 54], auf(0, .5, e)); }, kn, i => m[i]); }
  for (const u of [false, true]) { const H = 26, W = 13, P = [], m = [], kn = [], hinten = 7.5, vorn = u ? 11.55 : 11.9; for (let i = 0; i < H; i++) { const x = mi(hinten, vorn, i / (H - 1)), y = x > 11 ? kurve(u ? UNTEN_O : KANTE, klemm(u ? (x - 10.2) / .5 : x < 11.25 ? 1 + (x - 10.85) / .4 : x < 11.65 ? 2 + (x - 11.25) / .4 : 3 + (x - 11.65) / .28, 0, u ? 3 : 6))[1] : spaltB(x), z = x < BW ? lippe(BW, u) * Math.sqrt(klemm((x - hinten) / (BW - hinten))) : x > VORN ? kurve(u ? UNTEN_B : BREIT, klemm(u ? (x - 10.2) / .5 : 1.5 + (x - 11.05) / .4, 0, u ? 3 : 6))[0] * .94 : lippe(x, u) * .985;
      for (let j = 0; j < W; j++) { const q = j / (W - 1) * 2 - 1, wo = .34 * (1 - q * q) * auf(hinten, 8.9, x) * (u ? mi(1, .12, auf(9.0, 10.0, x)) : 1) * auf(vorn, 10.6, x); P.push([x, y + (u ? -.8 * wo : wo), z * q]); m.push([x, y + (u ? -3 : 3), 0]); { const xi = x - .95 * (1 - q * q); kn.push(6 + (xi < BW ? .5 : kiefer(xi, u))); } } }
    gitter(P, W, p => V.mi([66, 34, 30], u ? [168, 94, 86] : [150, 84, 74], auf(9.0, 11.2, p[0])), kn, i => V.p(M0(P[i]), m[i], 0)); function M0(p) { return [p[0], p[1] + (u ? -3 : 3), p[2]]; } }
  /* Zunge */ { const H = 12, W = 9, P = [], m = []; for (let i = 0; i < H; i++) { const t = i / (H - 1), x = mi(9.3, 11.1, t), b = .27 * Math.sqrt(Math.max(0, 1 - t ** 5)) + .01, y = spaltB(x) - .14 * (1 - t) - .03; for (let j = 0; j < W; j++) { const a = Math.PI * j / (W - 1); P.push([x, y + .11 * Math.sin(a) - .03 * Math.sin(a) ** 6, b * Math.cos(a)]); m.push([x, y - .5, 0]); } } gitter(P, W, p => V.mi([120, 56, 52], [212, 132, 122], auf(9.3, 10.4, p[0])), 7, i => m[i]); }
  /* Lider: Hautring vom Augapfel bis unter die Federn. Unten schmaler graugelber Saum, oben dunkel und vorgewölbt, nach vorn gesenkt */
  const A = augeB(feld, normal); for (const s of [1, -1]) { const n = [A.n[0], A.n[1], s * A.n[2]], X = V.e(V.x([0, 1, 0], n)), Y = V.x(n, X), vs = Math.sign(X[0]), W = 12, H = 57, P = [], m = [], f = []; for (let i = 0; i < H; i++) { const a = 2 * Math.PI * i / (H - 1), si = Math.sin(a), co = Math.cos(a), o1 = auf(-.05, .6, si), d = V.p(V.m(X, co * .76), Y, si * mi(.68, .50, auf(-.2, .4, si)) - co * vs * .09), rho = V.l(d), h = Math.sqrt(A.r ** 2 - rho ** 2), c = [A.m[0], A.m[1], s * A.m[2]], e = V.e(d); for (let j = 0; j < W; j++) { const t = j / (W - 1), br = mi(.13, .20, o1), k = klemm(t / .5) , aus = t < .5 ? br * k : br + (t - .5) * .7, hoch = h - .06 + mi(.10, .145, o1) * Math.sin(Math.PI * .5 * Math.min(1, k * 1.6)); let p = V.p(V.p(c, e, rho + aus), n, hoch); if (t > .5) { let g = [p[0], p[1], Math.abs(p[2])]; for (let q = 0; q < 3; q++) g = V.p(g, normal(g), -feld(g) - .10); g[2] *= s; p = V.mi(p, g, auf(.5, .85, t)); } P.push(p); m.push(c); f.push(V.mi(V.mi([84, 76, 64], [30, 24, 20], o1), V.mi([52, 44, 38], [40, 32, 28], o1), auf(.25, .55, t))); } } gitter(P, W, (p, i) => f[i], 6, i => m[i]); }
  M.P = M.P.map(kw); return M;
}
/* Stellen ohne Federn: Auge, Mundspalt und im Schnabel */
const imSchnabel = p => { if (p[0] < 10.55) return false; const u = klemm((p[0] - 10.4) / .55, 0, 3); return p[0] > 11.75 || p[1] < kurve(FIRST, u)[1] - .02 && p[1] > 31.6 && Math.abs(p[2]) < kurve(BREIT, u)[0] + .02; };
const kahl = (p, A) => { const q = kb(p), o = kb(A.ort); return Math.hypot(q[0] - o[0], q[1] - o[1], Math.abs(q[2]) - o[2]) < .80 || imSchnabel(q) || q[0] > BW - .1 && Math.abs(q[1] - spaltB(q[0])) < .12; };

/* ==================== 3. Kleingefieder: Länge, Strich und Farbe je Stelle, Farben sRGB ==================== */
const DUNKEL = [62, 45, 36], BRAUN = [94, 72, 56], HELL = [150, 124, 98], WEISS = [240, 237, 229], CREME = [228, 216, 196], BINDE = [44, 31, 26];
/* Augenbinde: Mittellinie vom Auge aus (b-Maße) und halbe Breite je Punkt: vom Zügel durch das Auge nach hinten, den Hals hinab bis in den Mantel */
const BINDEN = [[1.25, -.45, .30], [.1, -.05, .68], [-1.6, -.25, .90], [-3.2, -.85, 1.05], [-4.6, -1.9, 1.2], [-6.0, -3.4, 1.55], [-7.2, -5.2, 2.0]];
const binde = (x, y) => { let t = -9; for (let i = 1; i < BINDEN.length; i++) { const a = BINDEN[i - 1], b = BINDEN[i], dx = b[0] - a[0], dy = b[1] - a[1], u = klemm(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)); t = Math.max(t, mi(a[2], b[2], u) - Math.hypot(x - a[0] - dx * u, y - a[1] - dy * u)); } return t; };
function kopffarbe(p, n, A, z, r) {
  const q = kb(p), o = kb(A.ort), x = q[0] - o[0], y = q[1] - o[1], a = Math.hypot(x, y);
  let c = V.mi(WEISS, CREME, z * .55), rand = WEISS, randb = 0, typ = 0, mc = BINDE, franse = .9, breit = .2, heb = .14;
  /* Binde, Rand unregelmäßig */ const t = binde(x, y) + (r - .5) * .7 + (z - .5) * .35; if (t > 0) { c = V.mi(BINDE, DUNKEL, z * .8); if (t < .25 && z > .6) c = V.mi(c, HELL, .5); heb = .1; }
  /* Scheitel weiß mit dunklen Schaftstrichen vorn und am Hinterkopf */ else if (y > .8 && rausch(q[0] * 2.6, q[1] * 2.6, q[2] * 2.6) > .75 && z < .6) { c = V.mi(c, BINDE, .75); }
  /* dunkle Haut ums Auge und am Zügel */ if (a < 1.15 || x > .4 && x < 2.6 && y > -.7 && y < .45) { c = V.mi([62, 54, 50], [96, 88, 82], z * auf(.9, 2.4, x)); franse = .95; breit = .14; }
  return { c, rand, randb, typ, mc, w: 1, franse, breit, heb, kehle: auf(-1.7, -2.3, y) * auf(-2.6, .2, x) };
}
/* wo auf dem Vogel: u Lage auf der Achse (0 Schwanz, 8 Kopf), v 1 Rücken bis -1 Bauch, bein 0 bis 1 */
function wo(p, n) { const s = lage(p), x = p[0] - s.c[0], y = p[1] - s.c[1], b = x * s.n[0] + y * s.n[1], r = Math.hypot(b, p[2]) || 1, se = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, se), amBein = p[1] < SK.HUEFTE[1] + 1.6 ? auf(.6, .1, d) * auf(-.4, .4, rumpf(p)) : 0, q = kb(p); return { u: s.u, v: b / r, bein: amBein, t, kopf: auf(1.1, .2, kopf(p)) * auf(29.5, 31, q[1] + .3 * (q[0] - 6)), s, q }; }
const laenge = (p, n, A) => { const w = wo(p, n), q = w.q, o = kb(A.ort), schn = Math.hypot(q[0] - 11.2, q[1] - 32.7, q[2]); let L = linear([[0, 3.4], [1.5, 3.3], [3, 2.8], [4.5, 2.6], [5.5, 2.3], [6.4, 1.8], [7.2, 1.45], [8, 1.2]], w.u); L = mi(L, linear([[0, .3], [1.6, .42], [3, .68], [4.4, .95], [8, 1.35]], schn), w.kopf); L = mi(L, mi(2.4, 1.6, w.t), w.bein);
  /* kleine Haube: lange Federn am Hinterkopf */ const haube = auf(-1.9, -3.0, q[0] - o[0]) * auf(-.3, .5, q[1] - o[1]) * auf(-6.5, -4.5, q[0] - o[0]); L *= 1 + 1.25 * haube;
  L = mi(L, Math.min(L, .55), auf(8.9, 9.7, q[0]) * auf(.1, .4, spaltB(q[0]) - q[1]) * auf(27.5, 28.5, q[1])); const a = Math.hypot(q[0] - o[0], q[1] - o[1], Math.abs(q[2]) - o[2]); return mi(Math.min(L, .38), L, auf(1, 2, a)); };
const abstand = p => p[1] < 13 && p[0] > -9 && bein(p, p[2] < 0 ? -1 : 1)[0] < .4 ? .21 : mi(.29, .17, auf(30, 32, by(p[1])));
function strich(p, n, A) {
  const w = wo(p, n), s = w.s, q = w.q; let d = V.m(s.t, -1); if (w.kopf > 0) { const x = V.e([q[0] - 11.6, q[1] - 32.7, q[2]]); d = V.e(V.mi(d, V.p(x, [-.1, -.25, 0]), w.kopf)); }
  if (w.v < 0 && w.u > 1.5) d = V.p(d, [0, -.25, 0]); if (w.bein > 0) d = V.mi(d, V.e(V.p(SK.FERSE.map((x, i) => i === 2 ? x * Math.sign(p[2] || 1) : x), [SK.KNIE[0], SK.KNIE[1], SK.KNIE[2] * Math.sign(p[2] || 1)], -1)), w.bein); if (w.bein > 0) d = V.p(d, [-.1, -.7, 0], w.bein * auf(.1, .8, w.t));
  const o = kb(A.ort); /* Haube steht etwas ab */ const haube = auf(-1.9, -3.0, q[0] - o[0]) * auf(-.3, .5, q[1] - o[1]) * auf(-6.5, -4.5, q[0] - o[0]); d = V.e(V.p(d, [0, .45, 0], haube));
  const e = [p[0] - A.ort[0], p[1] - A.ort[1], p[2] - Math.sign(p[2] || 1) * A.ort[2]], l = V.l(e); d = V.p(V.e(d), V.e(e), .8 * auf(1.6, .7, l) * auf(.75, .1, e[1] / l)); d = V.e(V.p(d, n, -V.k(d, n)));
  const dy = q[1] - spaltB(q[0]); if (q[0] > BW - .5 && q[0] < 11 && Math.abs(dy) < 1.1) { const weg = V.p([0, Math.sign(dy), 0], n, -n[1] * Math.sign(dy)), e = V.e(weg), hin = V.k(d, e); if (hin < .12) d = V.p(d, e, (.12 - hin) * auf(1.1, .35, Math.abs(dy))); }
  return V.e(d);
}
function farbe(p, n, A, zz) {
  const w = wo(p, n), r = rausch(p[0] * .55 + 9, p[1] * .55, p[2] * .55 + 40), r2 = rausch(p[0] * 1.5, p[1] * 1.5 + 30, p[2] * 1.5), z = zz(), q = w.q, o = kb(A.ort);
  const hose = w.bein > .35; if (hose) return { c: V.mi(WEISS, CREME, z * .7), franse: .95, breit: .26, heb: .2, fall: w.t > .6 ? -.02 : undefined };
  /* Kopf und Vorderhals */ if (w.kopf > .5) return kopffarbe(p, n, A, z, r);
  const x = q[0] - o[0], y = q[1] - o[1], oben = w.v > .28 - .2 * auf(3.6, 5.2, w.u) * auf(6.6, 5.4, w.u);
  if (w.u > 4.6 && binde(x, y) + (r - .5) * 1.2 > 0) return { c: V.mi(BINDE, DUNKEL, z), franse: .7, breit: .34, heb: .14 };
  if (w.u > 5.6 && !(w.v > .72)) return { ...kopffarbe(p, n, A, z, r), breit: .3 };
  if (w.u > 6.4) return { c: V.mi(WEISS, CREME, z), franse: .85, breit: .24, typ: 1, mc: BINDE, w: 1.2 };
  if (oben || w.v > .05 && w.u > 4.4 && w.u < 5.6) return { c: V.mi(DUNKEL, BRAUN, z * z * .8), rand: HELL, randb: .08 + .1 * zz(), franse: .25, breit: .46, heb: .24 };
  /* Unterseite weiß. Brustband: braune Strichel quer über die Brust */ const band = auf(3.5, 4.2, w.u) * auf(5.7, 4.9, w.u) * auf(-1.1, -.6, w.v);
  if (band > .2 && r2 < band * .75) return { c: V.mi(CREME, HELL, z * .6), typ: 1, mc: [104, 80, 62], w: 2.2, franse: .8, breit: .25, heb: .12 };
  return { c: V.mi(WEISS, CREME, z * z * .7), franse: .7, breit: .38, heb: .15, kehle: auf(5.4, 6.6, w.u) };
}
/* Schultern über dem Flügel und Unterschwanzdecken */
function reihen(feld, normal) {
  const R = [], T = V.e([-.727, -.694, 0]), O = [-T[1], T[0], 0], haft = p => { for (let i = 0; i < 6; i++) p = V.p(p, normal(p), -feld(p) * .8); return p; };
  const lege = (x, y, z, L, unten, spreiz, f) => { let p = [x, y, z]; if (unten === false) p = haft(p); else for (let i = 0; i < 8; i++) p = V.p(p, V.e([0, 1, 2].map(k => rumpf(p.map((x, j) => x + (j === k ? .1 : 0))) - rumpf(p.map((x, j) => x - (j === k ? .1 : 0))))), -rumpf(p) * .8); const n0 = V.e(V.p(V.m(O, unten === false ? -1 : 1), [0, 0, z * .28])), d = V.e(V.p(V.p(T, O, unten || 0), [0, 0, z * spreiz])), n = V.e(V.p(n0, d, -V.k(n0, d))); R.push([p, { d, n, L, fall: 0, f }]); };
  let k = 0; const z1 = () => (++k * .6180339) % 1;
  for (let r = 0; r < 6; r++) for (let i = 0; i < 7; i++) { const z = (i - 3.25 + (r % 2) * .5) * .6; lege(-12.6 + r * .85, 8.9 - r * .36, z * .7, 6.6 - r * .3, Math.min(r * .06, .24), .04, { c: V.mi(WEISS, CREME, z1() * .7), franse: .85, breit: .25, heb: .14 }); }
  for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) { const z = (i - 3 + (r % 2) * .5) * .62; lege(-12.4 + r * 1.1, 13.7 + r * 1.2, z, 6 - r * .5, false, .06, { c: V.mi(DUNKEL, BRAUN, z1() * .7), rand: HELL, randb: .08, franse: .35, breit: .3, heb: .08 }); }
  return R;
}

/* ==================== 4. Flügel und Schwanz ==================== */
/* Jede Feder hat eine gefaltete Lage auf der Körperseite und eine offene Lage in der Flügelfläche.
   gefaltet: u nach hinten entlang der Flügelachse, w quer nach oben, beides cm auf der Hülle, h Höhe darüber
   offen:    X nach hinten, Y nach außen ab Schulter, Winkel phi (0 = nach hinten, 90 = nach außen)
   FEDERN: g Gruppe (0 Handschwinge, 1 Armschwinge, 6 Schirmfeder, 2 Decke oben, 3 Unterflügel, 5 Daumenfittich), z gefaltet, o offen, B halbe Breite, finger 1 = gefingert */
const ACHSE0 = [3.4, 24.5], AD = [-.750, -.661], AN = [-.661, .750]; /* Achse des angelegten Flügels: Bug, nach hinten, nach oben */
/* Hülle des angelegten Flügels: Mitte, halbe Höhe und halbe Breite entlang der Achse */
const HM = [[-4, .1], [2, -.3], [8, -.55], [14, -.3], [19, .1], [24, .2], [32, -.8], [40, -1.6], [46, -2.0]], HH = [[-5, 2.2], [-3, 3.2], [-1, 4.1], [1, 4.8], [3, 5.3], [6, 5.6], [9, 5.6], [14, 5.0], [20, 4.0], [26, 2.9], [32, 2.3], [40, 1.7], [46, 1.4]], HB = [[-5, 2.3], [-3.5, 3.2], [-2, 4.3], [0, 5.8], [2, 6.6], [5, 7.0], [9, 6.7], [14, 5.7], [19, 4.5], [24, 3.5], [30, 2.6], [40, 1.8], [46, 1.4]];
const { quer } = Greif3d.huellen({ ACHSE0, AD, AN, HM, HH, HB }), tafel = Greif3d.tafel, wuerfel = B.wuerfel, G = Math.PI / 180;
const LANG = 1.29, ELLE = [4.6, 9], HANDG = [-2, 19.5], SPITZE = [.2, 28.2];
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
  /* Fischadler: langer, schmaler Flügel. Angelegt reichen die Handschwingen über den Schwanz hinaus, offen Bug vor, Hand zurück (Möwen-M) */
  for (const f of F) { const Y = f.o.p[1], vor = 5.0 * Math.exp(-(((Y - 19) / 8) ** 2)), zur = .36 * Math.max(0, Y - 21); f.o.p = [f.o.p[0] - vor + zur, Y * LANG]; const finger = f.g === 0 && f.finger; f.o.L *= finger ? .98 : f.unter ? (f.art >= 1 && f.art < 5 ? 1.05 : .8) : .72; f.B *= finger ? .92 : .9; if (f.g === 0) { f.z.b = [f.z.b[0] + 3.4 * auf(0, .6, f.f), f.z.b[1]]; } if (f.g === 0 && f.finger) f.weit = 1.3; }
  return F;
})();
/* Schulterfedern: am Rumpf fest, liegen über dem Flügel und schließen den Rücken. Oberschwanzdecken: decken Bürzel und Schwanzansatz */
const SCHULTER = (() => { const S = []; for (let r = 0; r < 7; r++) for (let i = 0; i < 4; i++) { const k = r * 11 + i, f = (i + (r % 2) * .5) / 3.5, zt = [3.4, 5.7, 8.1, 10.7, 13.4, 16.3, 19.2][r] - f * [.2, .4, .7, 1.1, 1.6, 2.2, 2.6][r] + .5 * wuerfel(k, 11), Le = [4.8, 5.4, 6.0, 6.8, 7.8, 8.8, 9.6][r] * (1 + .06 * wuerfel(k, 12)), a = mi(1.50, .56, f) + .04 * wuerfel(k, 13); S.push({ a: [zt - Le, quer(Math.max(0, zt - Le), a + .03)], b: [zt, quer(Math.max(0, zt), a - .02)], h: [.5, .75, .88, .92, .92, .9, .85][r], B: [1.1, 1.2, 1.32, 1.42, 1.5, 1.55, 1.5][r] * (1 + .08 * wuerfel(k, 14)), r, i }); } return S; })();
const BUERZEL = (() => { const S = [], Y = [[8, 6.3], [12, 5.9], [16, 5.0], [20, 3.6], [24, 2.1], [30, .4]], Z = [[8, 6.2], [14, 5.0], [18, 3.7], [22, 2.9], [30, 2.6]], C = [[8, 0], [19, .4], [30, -1.6]], pt = (u, a) => { const c = tafel(C, u), y = c + (tafel(Y, u) - c) * Math.cos(a), z = tafel(Z, u) * Math.sin(a); return [ACHSE0[0] + AD[0] * u + AN[0] * y, ACHSE0[1] + AD[1] * u + AN[1] * y, z]; }; [[18, 27.6, 5], [14.6, 23.4, 5], [11.4, 19, 4]].forEach(([u0, u1, n], r) => { for (let i = 0; i < n; i++) { const a = ((i + .5) / n * 2 - 1) * 1.05, e = u1 - 1.6 * a * a + .3 * wuerfel(i, r + 20); S.push({ P: [pt(u0, a), pt((u0 + e) / 2, a * .97), pt(e, a * .9)], w: [[.4, 1, 1], [0, .4, .9], [0, 0, .35]][r], a, r, i, B: 1.75 }); } }); return S; })();
/* Schwanz: je Feder Winkel w (Grad), Wölbung dach und Höhe hoch, jeweils [zu, gefächert], Ansatz z, Länge L, halbe Breite B. s Seite, k Nummer von der Mitte */
const SCHWANZ = { richtung: [-.70, -.714, 0], oben: [-.714, .70, 0], federn: [...Array(12)].map((_, i) => { const s = i % 2 ? 1 : -1, k = Math.floor(i / 2), f = (k + .5) / 6; return { s, k, w: [s * f * 3.5, s * f * 46], z: s * f * 1.5, dach: [s * f * .95, s * f * .12], hoch: [.55 - k * .10 - f * f * .9 - (s > 0 ? .04 : 0), .55 - k * .10 - (s > 0 ? .04 : 0)], L: 17.4 - .10 * k * k, B: 1.75, bi: -.03, zz: (i * .37 + .2) % 1, sw: .012 }; }) };

/* ==================== 5. Farben und Muster der großen Federn (Schattierer, GLSL) und Kleinigkeiten ==================== */
/* muster setzt die Farbe c (linear, nicht sRGB). Zu haben: g Gruppe, ar Reihe/Art, i Nummer in der Gruppe, vE.y ebenso, z Zufall je Feder,
   x quer (-1 bis 1, außen positiv), ax = |x|, y entlang (0 Ansatz bis 1 Spitze), r Abstand vom Schaft im Umriss, kr Rand einschließlich Spitze,
   un Unterseite, vF.z gefingert, vL Länge, band(y, Anzahl, Breite, Zufall) Querbänder, hs(vec2) Zufall. Gruppe 4 ist der Schwanz */
const GLSL = {
  konst: `const vec3 DU=vec3(.042,.027,.018),BR=vec3(.085,.056,.037),HE=vec3(.27,.20,.14),SW=vec3(.011,.009,.008),WE=vec3(.80,.77,.70),CR=vec3(.62,.54,.40);`,
  muster: `
  if(g<.5){/* Handschwingen */float fin=vF.z;if(un){c=mix(WE*.86,CR*.8,.25);c=mix(c,SW*2.,band(y,7.5,.34,z)*.9);c=mix(c,SW*1.5,smoothstep(.50,.68,y+.03*ax)*mix(.55,1.,fin));}else{c=mix(DU*.8,BR*.8,.3+.5*z);c=mix(c,SW*1.4,smoothstep(.35,.75,y));}}
  else if(g<1.5||g>5.5){/* Armschwingen und Schirmfedern */if(un){c=mix(WE*.80,CR*.6,.3);c=mix(c,DU*.9,band(y,5.,.28,z)*.8);c=mix(c,DU*1.1,smoothstep(.83,.88,y));}else{c=mix(DU*.9,BR*.85,z*.7);c=mix(c,DU*.6,smoothstep(.75,.90,y)*.6);c=mix(c,HE,smoothstep(.93,.99,kr)*.35);}}
  else if(g<2.5){/* Deckfedern: dunkelbraun, feiner heller Saum */float h1=hs(vec2(z,3.)),h2=hs(vec2(z,8.));c=mix(DU*.95,BR*.85,h1*.8);c=mix(c,HE*.9,smoothstep(.82,.99,max(r,y))*mix(.08,.55,h2));}
  else if(g<3.5){/* Unterflügel: helle Decken, dunkles Fleckenband, dunkler Fleck am Handgelenk */if(ar<.5){c=WE*1.05;float o=hs(vec2(z,4.));c=mix(c,SW*2.,smoothstep(.45+.2*o,.65+.2*o,y)*(1.-smoothstep(.88,.95,y))*mix(.35,1.,step(.3,hs(vec2(z,11.)))));}else if(ar<4.5){c=mix(WE*1.2,CR*1.2,hs(vec2(z,5.))*.2);}else if(ar<5.5){c=mix(DU*.9,SW*2.,step(.5,hs(vec2(z,2.))));c=mix(c,WE*.85,smoothstep(6.0,8.,vE.y));}else c=mix(WE*.8,DU,step(.62,hs(vec2(z,9.))));}
  else if(g<4.5){/* Schwanz: oben braun mit Bändern, unten weißlich mit Bändern */float b=band(y*vL/16.,7.,.42,z*.1);if(un){c=mix(WE*.85,CR*.7,.2);c=mix(c,DU*1.2,b*.85*smoothstep(.1,.25,y));c=mix(c,DU*1.1,smoothstep(.82,.86,y));c=mix(c,WE*.85,smoothstep(.95,.98,y));}else{c=mix(BR*.95,DU,.3*ax);c=mix(c,DU*.7,b*.8);c=mix(c,DU*.55,smoothstep(.80,.85,y));c=mix(c,CR*.75,smoothstep(.95,.985,y));}}
  else if(g<5.5)c=un?DU*1.6:mix(DU*.9,BR*.8,r);
`,
  schaft: [.30, .24, .18], bauch: [.75, .72, .66], lid: [[.020, .016, .014], [.040, .030, .024]],
  rund: [.30, .24, .42, .45, .13, .35], kerbe: [.60, .56, .56, .72, .80], atem: [28, 20]
};

/* ==================== 6. Beine, Rumpfform im Flug, Verhalten ==================== */
const BEIN = { farbe: [160, 174, 182], kralle: [20, 20, 24], knie: .5, lauf: [.60, .10, .18] /* Halbmesser, Zugabe oben, unten */, sohle: .42,
  zehen: [[.56, 3.1], [0, 4.0], [-.60, 3.0]] /* [Winkel, Länge] */, zehR: [.50, .33, .08], hinten: [2.3, 2.3] /* Zehe, Kralle */, krallen: [2.1, 2.2, 2.4], krallR: [.31, .02],
  befiedert: null /* Adler, Bartgeier: { bis: .6, reihen: 6, rund: 9, L: 2.4, B: .7, dick: .7 }, Farbe dazu in GLSL.lauf (linear) */ };
/* Rumpf im Flug: je Achsenpunkt Faktor [oben, unten, seitlich], beuge: wie stark die Kehlseite beim Beugen nachgibt. knieFlug [zurück, hoch, enger], laufFlug: Lauf kürzer */
const FORM = { schmal: [[.92, .80, .84], [.84, .66, .78], [.80, .62, .76], [.78, .64, .77], [.78, .68, .79], [.80, .74, .77], [.86, .80, .74], [.94, .90, .80], [1, 1, .96]], beuge: [0, 0, 0, .06, .20, .40, .50, .40, 0], knieFlug: [4.2, 4.2, .42], laufFlug: .38 };
/* Verhalten: nur was vom Mäusebussard abweicht, alle Schlüssel stehen oben in js/greif3d-leben.js (VH) */
/* Segeln mit gewinkeltem Flügel: Arm leicht angehoben, Hand hängt. Rudern schwer und gemessen. Er rüttelt über dem Wasser */
const VH = { schlag: 2.4, flug: { hub: [.19, .12, .27], hand: -.13, pfeil: [.02, .06] }, ruettel: { anteil: .35, dauer: [3, 5] }, rufen: { offen: .46, takt: .9, n: 4 } };

return {
  name: "Fischadler", laenge_cm: 56, spannweite_cm: 160, mcm: .2566 /* Maß der App je echtem cm, aus der .v3d des Baukastens */, saat: 20270101,
  app: { bau: "greif", box: [[-25, 13], [-2.4, 36.4]], mitte: [0, 20.7, 0], stand: [-.4, 0, 3.4], spann: 80, schwanz: 17, wesen: { gleiten: .7, gewichte: { ruetteln: 1 } } },
  K, auge, schnabel, kahl, GF: { laenge, abstand, strich, farbe, reihen },
  haut: { h: .42 /* Maschenweite */, tief: p => -.16 - .5 * auf(20, 24, p[1]) * auf(31, 28.5, p[1]) },
  mund: { yMin: ky(29), innen: (x, y) => bx(x) >= 10.7 && by(y) <= 32.5 && by(y) >= 30, kehlAb: kx(7) },
  fl: { ACHSE0, AD, AN, HM, HH, HB, FEDERN, SCHULTER, BUERZEL, p: { hand: [-5.3, 19.5 * LANG], knick: [17.5 * LANG, 20.5 * LANG], hd: 19.8 * LANG, NY: 38, wink: [14, 30], twist: 31, wende: [12, 27] } },
  sw: SCHWANZ, glsl: GLSL, bein: BEIN, form: FORM, vh: VH, haken: {},
  schatten: { r: [27, 80], mitte: [[-5, 17], [0, 22]] },
  kopfExtra: {},
  /* Flug zum Ansehen mit der gewinkelten Haltung der Art */
  ansichten: (() => { const F = { flug: 1, nick: -.80, schlank: 1, fl: 1, fr: 1, al: .22, ar: .22, hl: -.12, hr: -.12, last: .06, faecher: .45, hv: 3, hh: -1.7, fuss: [[-14, 14.2, 1.8, 0, .8, 2.6], [-14, 14.2, -1.8, 0, .8, 2.6]], bodenlos: true }; return { unten: [90, -78, [0, 20, 0], 66, F], oben: [90, 78, [0, 20, 0], 66, F], flugv: [90, 2, [0, 22, 0], 66, F], flugs: [0, 4, [-3, 21, 0], 36, F], flug: [35, -16, [0, 20, 0], 66, F] }; })()
};
};

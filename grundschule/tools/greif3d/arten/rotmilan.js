/* Greife vom Bau der Milane und Weihen: gemeinsames Gerüst, alles Artspezifische steht in P (unten für den Rotmilan, sonst in schwarzmilan.js, kornweihe.js, rohrweihe.js).
   Gebaut wird zuerst in den Koordinaten des Mäusebussards (siehe maeusebussard.js und ../NEUES_MODELL.md), dann wird alles verzogen: Rumpf um die Hüfte flacher gedreht und gehoben
   oder gesenkt, Kopf verkleinert und an seinen neuen Platz geschoben, der Hals macht den Übergang. So bleiben Mund, Auge, Knochen und Federreihen heil. */
"use strict";
const { klemm, mi, auf, V, kurve, tafel: linear, rausch } = require("../rechnen.js"), B = require("../bau.js"), { kugel, kegel, weich } = B;
require("../../../js/greif3d.js"); /* Greif3d: Hüllentafeln wie im Browser */

function bau(kleid, P) {
/* ---------- Verzug: Basis → Welt ---------- */
const HU = [-2.2, 15.4], beta = P.beta * Math.PI / 180, cb = Math.cos(beta), sb = Math.sin(beta), KS = P.kopf.gross, P0 = [6, 31.6];
const dreh = d => [d[0] * cb + d[1] * sb, -d[0] * sb + d[1] * cb, d[2] || 0], rumpfW = p => { const d = dreh([p[0] - HU[0], p[1] - HU[1], p[2]]); return [HU[0] + d[0], HU[1] + P.hoch + d[1], d[2]]; };
const Q0 = (q => [q[0] + P.kopf.ort[0], q[1] + P.kopf.ort[1]])(rumpfW([...P0, 0])), kopfW = p => [Q0[0] + (p[0] - P0[0]) * KS, Q0[1] + (p[1] - P0[1]) * KS, (p[2] || 0) * KS];
const anteil = p => auf(23.5, 30.5, p[1] + .35 * (p[0] - 6));
const welt = p => { const t = anteil(p); if (t <= 0) return rumpfW(p); if (t >= 1) return kopfW(p); const a = rumpfW(p), b = kopfW(p); return [mi(a[0], b[0], t), mi(a[1], b[1], t), mi(a[2], b[2], t)]; };
const basis = q => { const x = q[0] - HU[0], y = q[1] - HU[1] - P.hoch; let p = [HU[0] + x * cb - y * sb, HU[1] + x * sb + y * cb, q[2] || 0]; if (anteil(p) <= 0 && q[1] < 20) return p; for (let i = 0; i < 14; i++) { const w = welt(p), e = [q[0] - w[0], q[1] - w[1], (q[2] || 0) - w[2]]; if (Math.abs(e[0]) + Math.abs(e[1]) + Math.abs(e[2]) < .002) break; p = [p[0] + .75 * e[0], p[1] + .75 * e[1], p[2] + .75 * e[2]]; } return p; };
const basisbein = q => { const p = basis([q[0], q[1], q[2] || 0]); return q.length > 2 ? [p[0], p[1], q[2]] : [p[0], p[1]]; };
const richtung = (p, d) => { const a = welt(p), b = welt(V.p(p, d, .05)); return V.e(V.p(b, a, -1)); }; /* p in Basis */
/* ==================== 1. Körper: Form als Abstandsfeld (unter 0 ist innen), Gelenke, Knochenbindung ==================== */
/* Maße vom Seitenfoto (27 Bildpunkte je cm, Vogel 54 cm). Achse vom Schwanzansatz bis zum Hinterkopf: [x, y, Halbmesser oben (Rücken), unten (Bauch), seitlich]. Immer 9 Punkte */
const ACHSE = [[-12.4, 11.9, 1.5, 2.8, 2.2], [-10, 13.4, 2.8, 4.5, 3.6], [-7, 15.3, 4.3, 6.0, 4.9], [-3.6, 17.7, 5.6, 6.8, 6.0], [0, 20.7, 6.8, 6.9, 6.7], [2.9, 24, 7.0, 6.5, 6.5], [4.7, 27.4, 6.1, 4.9, 5.4], [5.6, 30.2, 5.0, 3.9, 4.4], [6.2, 32.4, 3.8, 3.4, 3.6]].map((a, i) => { const f = i > 7 ? 1 : i > 6 ? .5 : 0; return [a[0], a[1], a[2] * mi(P.dick[0], 1, f), a[3] * mi(P.dick[1], 1, f), a[4] * mi(P.dick[2], 1, f)]; });
/* Gelenke. HALS: Hals von A (Rumpf) bis H (Schädel), in js/greif3d.js als Bogen nachgerechnet */
const SK = { HUEFTE: [-2.2, 15.4], KNIE: basisbein(P.bein.knie), FERSE: basisbein(P.bein.ferse), FUSS: basisbein(P.bein.fuss), HALS_A: [2.9, 24], HALS_TA: [.50, .866], HALS_H: [6, 31.6], HALS_TH: [.28, .96], SCHWANZ: [-11.6, 12.3], KIEFER: [7.75, 32.25], SCHNABEL: [12.6, 30.2], ACHSE: ACHSE.map(a => a.slice(0, 2)) };
const { lage, rumpf } = B.achse(ACHSE);
/* unter dem Auge läuft das Gesicht zum Schnabel hin schmal zu, Kopf und Kehle gemeinsam */
const schmal = p => [p[0], p[1], p[2] * (1 + 1.1 * auf(7.1, 9.1, p[0]) * auf(32.9, 31.95, p[1]) * auf(27.4, 30.6, p[1]))];
/* Kopf: flacher runder Scheitel, Überaugenwulst, Wangen, nach vorn schmal in den Schnabel */
function kopf0(p) { const q = [p[0], p[1], Math.abs(p[2])];
let d = kugel(p, [6.2, 33.4, 0], [3.8, 3.15, 3.4], -.06); d = weich(d, kugel(p, [6.0, 32.1, 0], [3.2, 2.6, 3.85], -.1), 1.2); d = weich(d, kugel(p, [8.6, 33.3, 0], [2.5, 2.15, 1.55], -.34), 1.2);
  d = weich(d, kegel(p, [9.2, 32.5, 0], [11.0, 32.45, 0], 1.4, .55)[0], .8); d = weich(d, kegel(q, [9.6, 34.35, 1.2], [6.9, 34.95, 2.55], .38, .38)[0], .7);
  if (P.schleier) { const R = [[7.0, 35.5, 2.2], [6.1, 34.1, 3.55], [6.1, 32.3, 3.95], [7.0, 30.8, 3.25], [8.5, 30.4, 1.9]]; for (let i = 1; i < R.length; i++) d = weich(d, kegel(q, R[i - 1], R[i], .5, .5)[0], .45); }
  /* Mulde vor und um das Auge */ d = -weich(-d, kugel(q, [8.9, 33.35, 3.5], [2.2, 1.05, 1.5], 0), .8); return d; }
const kopf = p => kopf0(schmal(p));
const bein = (p, s) => kegel(p, [SK.KNIE[0] - 1.2, SK.KNIE[1] + .6, SK.KNIE[2] * s * .90], [SK.FERSE[0] - .5, SK.FERSE[1] + .2, SK.FERSE[2] * s], P.bein.hose[0], P.bein.hose[1]);
const genau = p => { let d = rumpf(schmal(p)); if (p[1] > 26) d = weich(d, kopf(p), 1.6); if (p[1] < 22) { for (const s of [1, -1]) d = weich(d, bein(p, s)[0], 2.6); /* Bauchschürze: hockend hängt der Bauch zwischen und vor den Schenkeln herab, so gehen sie in ihn über */ d = weich(d, kegel(p, [SK.KNIE[0] - .2, SK.KNIE[1] + 2.2, 0], [SK.FERSE[0] + .2, SK.FERSE[1] + 2.0, 0], 4.3, 2.0)[0], 2.8); } return d; };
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
const { GELB, HORN, SPITZ } = P.schnabel;
/* Auge: sitzt unter dem Wulst, schaut seitlich nach vorn */
function auge(feld, normal) { const x = 7.75, y = 33.8; let z = 5; while (feld([x, y, z]) > 0) z -= .01; const n = normal([x, y, z]), N = V.e([n[0] * .6 + .33, n[1] * .4 - .02, n[2]]), r = P.auge.r; return { ort: [x, y, z], n: N, m: V.p([x, y, z], N, -.80), r, iris: P.auge.iris, pupille: P.auge.pupille }; }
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
const kopffarbe = (p, n, A, z, r) => { const x = p[0] - A.ort[0], y = p[1] - A.ort[1]; return P.kopffarbe({ p, x, y, a: Math.hypot(x, y), z, r }); };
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
/* Weg entlang der Achse in cm, für Bänder */
const weg = p => { const s = lage(p), x = (p[0] - s.c[0]) * s.t[0] + (p[1] - s.c[1]) * s.t[1]; return linear([[0, 0], [1, 2.8], [2, 6.4], [3, 10.5], [4, 15.2], [5, 19.6], [6, 23.4], [8, 28.7]], s.u) + x; };
function farbe(p, n, A, zz) {
  const w = wo(p, n), r = rausch(p[0] * .55 + 9, p[1] * .55, p[2] * .55 + 40), z = zz();
  if (w.kopf > .5) return kopffarbe(p, n, A, z, r);
  /* Kopffarbe läuft in den Nacken aus */ const nk = auf(P.nacken, 31, p[1]) * auf(-.35, .25, w.v); if (nk > 0 && rausch(p[0] * 3 + 5, p[1] * 3, p[2] * 3) < nk * 1.2 - .1) return { ...kopffarbe(p, n, A, z, r), breit: .34, franse: .7, kehle: 0 };
  return P.farbe({ p, n, u: w.u, v: w.v, bein: w.bein, t: w.t, z, r, zz, weg: () => weg(p), L: () => laenge(p, n, A) });
}
/* Von Hand gesetzte Reihen, am Körper fest: Schulterfedern über dem Flügel, Unterschwanzdecken */
function reihen(feld, normal) {
  const R = [], T = V.e([-.727, -.694, 0]), O = [-T[1], T[0], 0], haft = p => { for (let i = 0; i < 6; i++) p = V.p(p, normal(p), -feld(p) * .8); return p; };
  const lege = (x, y, z, L, unten, spreiz, f) => { let p = [x, y, z]; if (unten === false) p = haft(p); else for (let i = 0; i < 8; i++) p = V.p(p, V.e([0, 1, 2].map(k => rumpf(p.map((x, j) => x + (j === k ? .1 : 0))) - rumpf(p.map((x, j) => x - (j === k ? .1 : 0))))), -rumpf(p) * .8); const n0 = V.e(V.p(V.m(O, unten === false ? -1 : 1), [0, 0, z * .28])), d = V.e(V.p(V.p(T, O, unten || 0), [0, 0, z * spreiz])), n = V.e(V.p(n0, d, -V.k(n0, d))); R.push([p, { d, n, L, fall: 0, f }]); };
  let k = 0; const z1 = () => (++k * .6180339) % 1;
  for (let r = 0; r < 8; r++) for (let i = 0; i < 7; i++) { const z = (i - 3.25 + (r % 2) * .5) * .62, w = 3.4 - r * .2, ph = 1.25 - .38 * w + (z1() - .5) * .2; lege(-12.9 + r * .85, 8.7 - r * .36, z * .74, 8.4 - r * .3, Math.min(r * .06, .24), .05, P.steiss(z1(), ph, w)); }
  for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) { const z = (i - 3 + (r % 2) * .5) * .58; lege(-12.4 + r * 1.1, 14 + r * 1.2 - 1.2 * (1 - P.dick[0]) * 4, z, 6 - r * .5, false, .06, P.buerzelfarbe(z1())); }
  return R;
}

/* ==================== 4. Flügel und Schwanz ==================== */
/* Jede Feder hat eine gefaltete Lage auf der Körperseite und eine offene Lage in der Flügelfläche.
   gefaltet: u nach hinten entlang der Flügelachse, w quer nach oben, beides cm auf der Hülle, h Höhe darüber
   offen:    X nach hinten, Y nach außen ab Schulter, Winkel phi (0 = nach hinten, 90 = nach außen)
   FEDERN: g Gruppe (0 Handschwinge, 1 Armschwinge, 6 Schirmfeder, 2 Decke oben, 3 Unterflügel, 5 Daumenfittich), z gefaltet, o offen, B halbe Breite, finger 1 = gefingert */
const ACHSE0 = [3.4, 24.5], AD = [-.750, -.661], AN = [-.661, .750]; /* Achse des angelegten Flügels: Bug, nach hinten, nach oben */
/* Hülle des angelegten Flügels: Mitte, halbe Höhe und halbe Breite entlang der Achse */
const LU = P.fl.LU, HM = [[-4, .1], [2, -.3], [8, -.55], [14, -.3], [19, .1], [24, .2], [32, -.8], [40, -2.0]].map(([u, h]) => [u * LU, h]), HH = [[-5, 2.6], [-3, 3.7], [-1, 4.7], [1, 5.4], [3, 5.9], [6, 6.2], [9, 6.3], [14, 5.7], [20, 4.5], [26, 3.4], [32, 2.75], [40, 2.4]].map(([u, h]) => [u * LU, h * P.fl.huelle[0]]), HB = [[-5, 2.6], [-3.5, 3.6], [-2, 4.8], [0, 6.5], [2, 7.4], [5, 7.8], [9, 7.5], [14, 6.5], [19, 5.2], [24, 4.1], [30, 3.2], [40, 2.5]].map(([u, h]) => [u * LU, h * P.fl.huelle[1]]);
const { quer } = Greif3d.huellen({ ACHSE0, AD, AN, HM, HH, HB }), tafel = Greif3d.tafel, wuerfel = B.wuerfel, G = Math.PI / 180;
const LANG = P.fl.LANG, CH = P.fl.CH; /* offener Flügel: Faktor auf die Weite und auf die Tiefe */
const ELLE = [4.6, 9], HANDG = [-2, 19.5], SPITZE = [.2, 28.2];
const FEDERN = (() => {
  const F = [], neu = (g, i, f, z, o, B, extra = {}) => F.push({ g, i, f, z, o, B, ...extra });
  const arm = f => { /* f 0 Handgelenk bis 1 Körper: Ansatz der Armschwingen */ const T = [[-.6, 19.6], [2.0, 14.6], [4.6, 9.4], [5.2, 5], [4.6, .8]], u = f * 4, i = Math.min(3, Math.floor(u)), t = u - i; return [mi(T[i][0], T[i + 1][0], t), mi(T[i][1], T[i + 1][1], t)]; }, vorn = Y => Y < 19.5 ? mi(-1.6, -3.4, auf(0, 12, Y)) : mi(-3.4, -.4, (Y - 19.5) / 9);
  const PL = [19.8, 21, 22.6, 24.6, 27, 29.2, 30.2, 29.4, 26.4, 20.5], PW = [9, 13.5, 19, 25.5, 33, 41, 49.5, 58, 67, 76];
  for (let i = 0; i < 10; i++) { const f = i / 9, zt = [29, 30.6, 32.2, 33.8, 35.2, 36.4, 37.2, 37.3, 36.0, 32.6][i]; neu(0, i, f, { a: [mi(9.5, 6.5, f), mi(-2.2, -4.0, f)], b: [zt, quer(zt, mi(.85, .20, f))], h: .02 + .02 * f }, { p: [mi(HANDG[0] + 1.2, SPITZE[0], f), mi(HANDG[1] + .9, SPITZE[1], Math.pow(f, .85))], w: PW[i], L: PL[i], h: .0 - .035 * i }, i >= P.fl.finger ? 1.45 : 1.75, { finger: i >= P.fl.finger ? 1 : 0, weit: i >= P.fl.finger ? 1.55 : 1.42 }); }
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
  for (const f of F) { f.o.p = [f.o.p[0] * (f.g ? CH : 1), f.o.p[1] * LANG]; f.o.L *= f.g ? CH : P.fl.hand; f.z.a = [f.z.a[0] * LU, f.z.a[1]]; f.z.b = [f.z.b[0] * LU, f.z.b[1]]; }
  return F;
})();
/* Schulterfedern: am Rumpf fest, liegen über dem Flügel und schließen den Rücken. Oberschwanzdecken: decken Bürzel und Schwanzansatz */
const SCHULTER0 = (() => { const S = []; for (let r = 0; r < 7; r++) for (let i = 0; i < 4; i++) { const k = r * 11 + i, f = (i + (r % 2) * .5) / 3.5, zt = [3.4, 5.7, 8.1, 10.7, 13.4, 16.3, 19.2][r] - f * [.2, .4, .7, 1.1, 1.6, 2.2, 2.6][r] + .5 * wuerfel(k, 11), Le = [4.8, 5.4, 6.0, 6.8, 7.8, 8.8, 9.6][r] * (1 + .06 * wuerfel(k, 12)), a = mi(1.50, .56, f) + .04 * wuerfel(k, 13); S.push({ a: [zt - Le, quer(Math.max(0, zt - Le), a + .03)], b: [zt, quer(Math.max(0, zt), a - .02)], h: [.5, .75, .88, .92, .92, .9, .85][r], B: [1.1, 1.2, 1.32, 1.42, 1.5, 1.55, 1.5][r] * (1 + .08 * wuerfel(k, 14)), r, i }); } return S; })();
const BUERZEL0 = (() => { const S = [], Y = [[8, 6.3], [12, 5.9], [16, 5.0], [20, 3.6], [24, 2.1], [30, .4]], Z = [[8, 6.2], [14, 5.0], [18, 3.7], [22, 2.9], [30, 2.6]], C = [[8, 0], [19, .4], [30, -1.6]], pt = (u, a) => { const c = tafel(C, u), y = c + (tafel(Y, u) - c) * Math.cos(a), z = tafel(Z, u) * Math.sin(a); return [ACHSE0[0] + AD[0] * u + AN[0] * y, ACHSE0[1] + AD[1] * u + AN[1] * y, z]; }; [[18, 27.6, 5], [14.6, 23.4, 5], [11.4, 19, 4]].forEach(([u0, u1, n], r) => { for (let i = 0; i < n; i++) { const a = ((i + .5) / n * 2 - 1) * 1.05, e = u1 - 1.6 * a * a + .3 * wuerfel(i, r + 20); S.push({ P: [pt(u0, a), pt((u0 + e) / 2, a * .97), pt(e, a * .9)], w: [[.4, 1, 1], [0, .4, .9], [0, 0, .35]][r], a, r, i, B: 1.75 }); } }); return S; })();
const streck = q => [q[0] * LU, q[1]];
const SCHULTER = SCHULTER0.map(f => ({ ...f, a: streck(f.a), b: streck(f.b) }));
/* die Bürzeldecken liegen als Punkte im Raum, sie wandern mit dem Rumpf mit, sonst stehen sie beim flacher gedrehten Körper als Zipfel hoch */
const BUERZEL = BUERZEL0.map(f => ({ ...f, P: f.P.map(q => { const o = [q[0], q[1], q[2] * .85]; return rumpfW(o); }) }));
/* Schwanz: je Feder Winkel w (Grad), Wölbung dach und Höhe hoch, jeweils [zu, gefächert], Ansatz z, Länge L, halbe Breite B. s Seite, k Nummer von der Mitte */
const ST = P.schwanz, SCHWANZ = { richtung: [-.70, -.714, 0], oben: [-.714, .70, 0], federn: [...Array(12)].map((_, i) => { const s = i % 2 ? 1 : -1, k = Math.floor(i / 2), f = (k + .5) / 6; return { s, k, w: [s * f * ST.zu, s * f * ST.auf], z: s * f * 1.3, dach: [s * f * .95, s * f * .12], hoch: [.55 - k * .10 - f * f * .9 - (s > 0 ? .04 : 0), .55 - k * .10 - (s > 0 ? .04 : 0)], L: ST.mitte + (ST.aussen - ST.mitte) * (k / 5) ** 1.5, B: ST.B, bi: -.03, zz: (i * .37 + .2) % 1, sw: .012 }; }) };


/* ==================== Zusammensetzen: alles in die Welt verziehen ==================== */
const nw = q => { const e = .03, d = [0, 1, 2].map(k => feld(basis(q.map((x, j) => x + (j === k ? e : 0)))) - feld(basis(q.map((x, j) => x - (j === k ? e : 0))))); return V.e(d); };
const feldW = q => feld(basis(q));
const augeB = auge(feld, normal), augeW = () => ({ ...augeB, ort: welt(augeB.ort), m: welt(augeB.m), n: richtung(augeB.ort, augeB.n), r: augeB.r * KS });
const spaltW = x => Q0[1] + (spalt(P0[0] + (x - Q0[0]) / KS) - P0[1]) * KS, winkelW = Q0[0] + (WINKEL - P0[0]) * KS;
const grenzen = [[KISTE[0][0], KISTE[0][1]], [KISTE[1][0], KISTE[1][1]], [KISTE[2][0], KISTE[2][1]]], ecken = []; for (const x of grenzen[0]) for (const y of grenzen[1]) ecken.push(welt([x, y, 0]));
const KW = [[Math.min(...ecken.map(e => e[0])) - 1, Math.max(...ecken.map(e => e[0])) + 1], [Math.min(3.5, ...ecken.map(e => e[1])), Math.max(...ecken.map(e => e[1])) + 1], KISTE[2]];
const w2 = a => welt([a[0], a[1], a[2] || 0]).slice(0, 2), d2 = (a, d) => richtung([...a, 0], [...d, 0]).slice(0, 2);
const SKW = { HUEFTE: w2(HU), KNIE: P.bein.knie, FERSE: P.bein.ferse, FUSS: P.bein.fuss, HALS_A: w2(SK.HALS_A), HALS_TA: d2(SK.HALS_A, SK.HALS_TA), HALS_H: w2(SK.HALS_H), HALS_TH: d2(SK.HALS_H, SK.HALS_TH), SCHWANZ: w2(SK.SCHWANZ), KIEFER: w2(SK.KIEFER), SCHNABEL: w2(SK.SCHNABEL), ACHSE: SK.ACHSE.map(w2) };
const KW_ = { SK: SKW, WINKEL: winkelW, spalt: spaltW, feld: feldW, normal: nw, KISTE: KW, knochen: (q, seite) => knochen(basis(q), seite), rumpf: q => rumpf(basis(q)), kopf: q => kopf(basis(q)) };
function schnabelW() {
  const M = schnabel(feld, normal), bs = P.schnabel.gross, o = [10.4, 32.35];
  M.P.forEach((p, i) => { /* Schnabel samt Mundfalte um seinen Ansatz kleiner oder größer */ const f = auf(8.9, 10.4, p[0]), g = mi(1, bs, f), q = [o[0] + (p[0] - o[0]) * g, o[1] + (p[1] - o[1]) * g, p[2] * g]; const n = M.N[i]; M.P[i] = welt(q); M.N[i] = richtung(q, n); });
  return M;
}
const basisA = () => augeB, mass = p => mi(1, KS, anteil(p));
const GFW = {
  laenge: (q, n) => { const p = basis(q); return laenge(p, normal(p), basisA()) * mass(p); },
  abstand: q => abstand(basis(q)),
  strich: (q, n) => { const p = basis(q); return richtung(p, strich(p, normal(p), basisA())); },
  farbe: (q, n, A, zz) => { const p = basis(q); const f = farbe(p, normal(p), basisA(), zz); return f; },
  reihen: () => reihen(feld, normal).map(([p, e]) => [welt(p), { ...e, d: richtung(p, e.d), n: richtung(p, e.n) }])
};
const flaeche = a => rumpfW([a[0], a[1], 0]).slice(0, 2), drehe = d => dreh([...d, 0]).slice(0, 2);
const sw = { ...SCHWANZ, richtung: dreh([...P.schwanz.richtung, 0]) }; sw.oben = [-Math.abs(sw.richtung[1]), Math.abs(sw.richtung[0]), 0];
const nick = -.80 + beta, FLUG = { flug: 1, nick, schlank: 1, fl: 1, fr: 1, al: .16, ar: .16, hl: .10, hr: .10, last: .10, faecher: P.schwanz.flugfaecher, hv: 3.0, hh: -1.7, fuss: [[-14, 14.2 + P.hoch, 1.8, 0, .8, 2.6], [-14, 14.2 + P.hoch, -1.8, 0, .8, 2.6]], bodenlos: true };
const hub = P.vh?.flug?.hub?.[0] ?? .13; FLUG.al = FLUG.ar = hub; FLUG.hl = FLUG.hr = P.vh?.flug?.hand ?? .10;
const weit = P.spannweite_cm / (P.laenge_cm / 54) / 122, ansichten = {
  unten: [90, -78, [0, 20, 0], 58 * weit, FLUG], oben: [90, 78, [0, 20, 0], 58 * weit, FLUG], flug: [35, -16, [0, 20, 0], 58 * weit, FLUG], flugs: [0, 4, [-6, 20, 0], 32 * weit, FLUG], flugv: [90, 2, [0, 22, 0], 58 * weit, FLUG], foben: [85, 50, [3, 20, 0], 26, FLUG],
  fkopfs: [0, 0, [15, 19, 0], 9, FLUG], fkopfo: [70, 40, [15, 19, 0], 9, FLUG], fkopfu: [80, -25, [15, 19, 0], 9, FLUG], landen: [90, -4, [0, 18, 0], 58 * weit, { ...FLUG, nick: nick + 1.05, al: .25, ar: .25, hl: .15, hr: .15, vl: .7, vr: .7, last: .16, faecher: 1, schwanz: -.5, kn: -.25, hv: 0, hh: 0, fuss: [[3, 9, 3.4, 0, .35, .6], [3, 9, -3.4, 0, .35, .6]] }],
  ...P.ansichten };
const BEIN = { farbe: P.bein.farbe, kralle: [24, 24, 28], knie: .55, lauf: P.bein.lauf, sohle: .42, zehen: P.bein.zehen, zehR: [.46, .30, .08], hinten: [2.1, 2.0], krallen: [1.5, 1.6, 1.8], krallR: [.27, .02], befiedert: null };
const FORM = { schmal: [[.92, .80, .84], [.84, .66, .78], [.80, .62, .76], [.78, .64, .77], [.78, .68, .79], [.80, .74, .77], [.86, .80, .74], [.94, .90, .80], [1, 1, .96]], beuge: [0, 0, 0, .06, .20, .40, .50, .40, 0], knieFlug: [4.2, 4.2, .42], laufFlug: .38 };
const GLSL = { ...P.glsl, rund: [.30, .24, .42, .45, .13, .35], kerbe: [.60, .56, .56, .72, .80], atem: [28, 20] };
return {
  name: P.name, laenge_cm: P.laenge_cm, spannweite_cm: P.spannweite_cm, mcm: P.mcm, saat: P.saat,
  app: { bau: "greif", box: P.box, mitte: [0, 20.7 + P.hoch, 0], stand: [SKW.FUSS[0], 0, 3.5], spann: P.spannweite_cm * 27 / P.laenge_cm, schwanz: P.schwanz.aussen + 3, wesen: P.wesen },
  K: KW_, auge: augeW, schnabel: schnabelW, kahl: q => kahl(basis(q), augeB), GF: GFW,
  haut: { h: .40, tief: q => { const p = basis(q); return -.16 - .5 * auf(20, 24, p[1]) * auf(31, 28.5, p[1]); } },
  mund: { yMin: Q0[1] + (29 - P0[1]) * KS, innen: (x, y) => { const p = [P0[0] + (x - Q0[0]) / KS, P0[1] + (y - Q0[1]) / KS]; return p[0] >= 10.7 && p[1] <= 32.5 && p[1] >= 30; }, kehlAb: Q0[0] + (7 - P0[0]) * KS },
  fl: { ACHSE0: flaeche(ACHSE0), AD: drehe(AD), AN: drehe(AN), HM, HH, HB, FEDERN, SCHULTER, BUERZEL, p: { hand: [P.fl.bug, 19.5 * LANG], knick: [17.5 * LANG, 20.5 * LANG], hd: 19.8 * LANG, NY: 35, wink: [14, 29], twist: 30, wende: [11.5, 25] } },
  sw, glsl: GLSL, bein: BEIN, form: FORM, vh: { nick, ...P.vh }, haken: {},
  schatten: { r: [27, 74], mitte: [[-5, 17], [0, 22]] },
  kopfExtra: {},
  ansichten
};
}
module.exports = kleid => bau(kleid, ROTMILAN(kleid));
module.exports.bau = bau;

/* ==================== Rotmilan ==================== */
/* Verhältnisse von den Fotos: waagerechter als der Bussard, kleiner Kopf, kurze Beine, sehr langer tief gegabelter Schwanz, lange schmale Flügel (Spannweite 2,5 mal die Länge) */
function ROTMILAN() {
  return {
    name: "Rotmilan", laenge_cm: 63, spannweite_cm: 160, mcm: .2609, saat: 20261231,
    beta: 1, hoch: -5.6, kopf: { gross: .88, ort: [.0, -1.0] }, dick: [.86, .82, .80],
    bein: { knie: [.8, 8.0, 3.6], ferse: [-2.2, 2.9, 3.1], fuss: [-.3, .75, 3.0], hose: [3.6, 1.6], farbe: [226, 176, 46], lauf: [.50, .08, .14], zehen: [[.56, 2.8], [0, 3.6], [-.60, 2.7]] },
    auge: { r: .98, iris: [184, 154, 96], pupille: .46 },
    schnabel: { GELB: [236, 192, 52], HORN: [134, 122, 100], SPITZ: [34, 30, 30], gross: .96 },
    nacken: 26.5,
    /* Kopf hell weißgrau mit feinen dunklen Strichen, Kehle fast weiß, um das Auge etwas dunkler */
    kopffarbe({ x, y, a, z, r }) {
      let c = V.mi([212, 208, 200], [240, 237, 230], z), randb = 0, typ = 1, mc = [130, 118, 106], w = .5, breit = .17, franse = .9;
      const hinten = auf(-2.8, -5.0, x) * auf(-3.0, -1.0, y); c = V.mi(c, [200, 176, 148], hinten * .6); c = V.mi(c, [176, 170, 164], auf(.8, 2.2, y) * .35);
      const wange = auf(-1.0, .4, x) * auf(.6, -.6, y) * auf(-2.4, -1.4, y); c = V.mi(c, [182, 178, 172], wange * .8); const zuegel = auf(.7, 1.5, x) * auf(.8, -.1, y) * auf(-1.8, -1.2, y); c = V.mi(c, [214, 210, 202], zuegel);
      const kinn = auf(-1.6, -2.3, y) * auf(-2.6, .2, x + .3 * y + 1); c = V.mi(c, [232, 228, 216], kinn * .9);
      const hof = auf(1.5, 1.05, a); c = V.mi(c, [140, 130, 118], hof * .6);
      if (hof > .3 || zuegel > .5 || kinn > .6) { typ = 0; }
      if (y < -3.2 - (r - .5) * 1.5) { c = V.mi(c, [188, 132, 88], auf(-3.2, -4.8, y)); mc = [72, 44, 30]; w = 1.3; }
      return { c, rand: [232, 226, 214], randb, typ, mc, w, franse, breit, heb: .12, kehle: kinn };
    },
    /* Unterseite leuchtend rostrot mit dunklen Schaftstrichen, Vorderbrust blasser. Oben dunkelbraun mit breiten rostroten bis rahmfarbenen Säumen */
    farbe({ u, v, bein, t, z, r, zz }) {
      if (bein > .35) return { c: V.mi([150, 72, 34], [180, 94, 46], z), typ: z > .6 ? 1 : 0, mc: [80, 40, 24], w: .8, randb: 0, franse: 1, breit: .22, heb: .24, fall: t > .6 ? -.02 : undefined };
      if (v < -.2 && u < 1.8) return { c: V.mi([196, 134, 88], [214, 166, 122], z), typ: 0, franse: .8, breit: .34, heb: .1 };
      if (v > .30 - .12 * auf(5, 7, u)) { const nack = auf(5.2, 6.8, u); return { c: V.mi(V.mi([58, 40, 32], [104, 66, 44], z), [168, 118, 82], nack * .7), typ: 1, mc: [42, 30, 26], w: 1.2, rand: V.mi([178, 116, 72], [220, 182, 136], zz() * auf(.4, .9, z)), randb: mi(.24, .16, nack), franse: mi(.2, .6, nack), breit: mi(.42, .24, nack), heb: .22 }; }
      const brust = auf(5.0, 6.3, u + (r - .5) * .8); return { c: V.mi(V.mi([190, 96, 44], [216, 124, 60], z), [214, 178, 140], brust * .75), typ: 1, mc: V.mi([74, 40, 26], [104, 76, 56], brust), w: mi(1.05, .85, brust), rand: [232, 166, 108], randb: .12, franse: .8, breit: mi(.34, .22, brust), heb: .14, kehle: auf(5.4, 6.6, u) };
    },
    steiss: z => ({ c: V.mi([204, 150, 106], [222, 182, 140], z), typ: 0, randb: 0, franse: .8, breit: .25, heb: .16 }),
    buerzelfarbe: z => ({ c: V.mi([142, 72, 38], [176, 96, 50], z), typ: 0, rand: [200, 130, 80], randb: .12, franse: .35, breit: .24, heb: .08 }),
    fl: { LU: 1.09, LANG: 1.15, CH: .83, hand: 1.0, bug: -3.4, huelle: [.82, .80], finger: 4 },
    schwanz: { mitte: 22.0, aussen: 33.0, B: 1.7, zu: 4.5, auf: 42, richtung: [-.67, -.74], flugfaecher: .45 },
    glsl: {
      konst: `const vec3 DU=vec3(.040,.026,.019),BR=vec3(.11,.055,.030),HE=vec3(.46,.30,.17),RO=vec3(.42,.115,.028),RU=vec3(.28,.085,.028),SW=vec3(.012,.010,.009),WE=vec3(.80,.76,.68),GR=vec3(.20,.16,.13);`,
      muster: `
  if(g<.5){/* Handschwingen: schwarze Finger, unten ein großes weißes Fenster am Ansatz */float fin=vF.z,ab=mix(.78,.50,fin);if(un){c=WE*mix(.98,.80,hs(vec2(z,2.)));c=mix(c,GR*1.2,band(y,8.,.24,z)*.55*smoothstep(.3,.5,y));c=mix(c,SW*2.,smoothstep(ab-.04,ab+.05,y+.04*ax));c=mix(c,GR*.6,step(0.,x)*.6*smoothstep(.3,.55,y)*fin);if(fin<.5&&vE.y<4.5)c=mix(c,GR,smoothstep(.6,.75,y)*.7);}else{c=DU*.85;c=mix(c,GR*1.5,(1.-smoothstep(.25,.6,y))*.6*smoothstep(1.,3.,vE.y));c=mix(c,SW,smoothstep(.55,.8,y));}}
  else if(g<1.5||g>5.5){/* Armschwingen und Schirmfedern */if(un){c=mix(GR*1.35,WE*.55,.4);c=mix(c,DU*1.6,band(y,6.,.32,z)*.75);c=mix(c,DU,smoothstep(.78,.86,y));c=mix(c,WE*.6,smoothstep(.97,.995,y));}else{c=mix(DU*1.3,BR*.9,hs(vec2(z,4.)));c=mix(c,GR*1.4,step(x,0.)*.35);c=mix(c,DU*.7,band(y,6.,.34,z)*.6);c=mix(c,HE*.8,smoothstep(.93,.99,kr)*.7*step(5.5,g));c=mix(c,HE*.55,smoothstep(.90,.98,kr)*.45);}}
  else if(g<2.5){/* Deckfedern: dunkle Mitte, rostrote Säume, die mittleren hell (Feld auf dem Flügel) */float h1=hs(vec2(z,3.)),h2=hs(vec2(z,8.));c=mix(DU*1.1,BR*.9,h1*.7);float hell=step(2.5,ar)*step(ar,5.5)*smoothstep(.15,.5,h2);vec3 sa=mix(RU*1.15,HE*1.15,max(hell,h2*.5));float w=mix(.16,.34,hell),sp=max(r*smoothstep(.2,.6,y),smoothstep(.55,1.,y));c=mix(c,sa,smoothstep(1.-w*1.6,1.-w*.5,sp));c=mix(c,DU,smoothstep(.12,.03,ax)*smoothstep(.95,.6,y));if(ar<1.5)c=mix(DU*.8,DU*1.4,r);}
  else if(g<3.5){/* Unterflügeldecken rostbraun gestrichelt, dunkler Bugfleck */if(ar<.5){c=GR*.9;c=mix(c,DU,band(y,5.,.36,z)*.7);}else if(ar<4.5){c=mix(RU*1.0,BR*1.6,hs(vec2(z,5.)));c=mix(c,DU*.9,smoothstep(.14,.04,ax)*smoothstep(.15,.5,y)*.8);c=mix(c,HE*.9,smoothstep(.65,.95,r)*.4);}else if(ar<5.5){c=mix(BR*.8,SW*1.8,smoothstep(.15,.4,y));}else c=mix(BR*1.1,RU,smoothstep(.6,.95,r)*.6);}
  else if(g<4.5){/* Schwanz oben leuchtend rostrot, außen dunklere Spitzen, unten blass */float k=abs(i);if(un){c=mix(WE*.55,HE*.95,.45);c=mix(c,GR*1.2,band(y*vL/22.,9.,.22,0.)*.45*smoothstep(.45,.8,y));c=mix(c,GR*.9,smoothstep(.9,.97,y)*.4);}else{c=mix(RO*.95,RO*1.2,ax);c=mix(c,RU*.55,band(y*vL/22.,9.,.20,0.)*.5*smoothstep(.5,.75,y));c=mix(c,DU*1.2,smoothstep(3.6,4.6,k)*(smoothstep(.6,.9,y)*.75+step(0.,x*vF.w)*.0));c=mix(c,HE*.9,smoothstep(.975,.995,y));}}
  else if(g<5.5)c=un?DU*1.6:mix(DU*.9,BR*.8,r);
`,
      schaft: [.34, .24, .16], bauch: [.28, .10, .035], lid: [[.20, .15, .08], [.16, .12, .08]]
    },
    box: [[-39, 14], [-12, 34]], wesen: { gleiten: .85, gewichte: { ruetteln: 0 } },
    vh: { schlag: 2.4, ruettel: { anteil: 0, dauer: [3, 5] }, flug: { hub: [.12, .08, .25], amp: [.52, .72, .36], hand: .02, faecher: [.55, .2, .9], pfeil: [.10, .14] } },
    ansichten: { seite: [0, 3, [-11, 17, 0], 29, {}], schraeg: [38, 6, [-5, 17, 0], 26, {}], links: [180, 3, [-11, 17, 0], 29, {}] }
  };
}

/* Gemeinsames der Tauben (Ringeltaube, Hohltaube, Türkentaube), keine eigene Art. Gerüst aus _kraehen.js übernommen und auf Taubengestalt umgebaut:
   kleiner runder Kopf mit steiler Stirn auf schmalem Hals, kurzer zarter Schnabel mit aufgewölbter heller Wachshaut und verdickter Spitze, tiefer Brustkorb,
   sehr kurze Beine, breiter gerader Schwanz, lange spitze Flügel. Die Art-Dateien geben Maße, Farben und Muster mit, Grundwerte S sind die der Ringeltaube.
   Maße in Bauplan-cm (der Vogel ist 54 lang), Blick +x, oben +y, rechte Seite +z, Boden y = 0. Umriss nach Seitenfotos sitzender Ringeltauben.
   S: achse, breit, sk, schwanzrichtung, kopf, kopfmitte, auge, augenort, iris, pupille, ring, schnabelfarbe(t, hoch, oben), lippe, flz, hand, hand10, zu10, finger, tief, bug, spann, schwanz, schwanzbreit, stufe, faecher, fuss, beinfarbe, vh, gewichte, gleiten
   Farben: kopffarbe({x, y, z, r, l, q, p}), ruecken, unten, hose, steiss, buerzel wie bei den Krähen. hals(p, z, r, zz, n): Zeichnung am Hals (Fleck, Glanz, Ring), sonst null. kurz(p): Faktor auf die Federlänge (scharfe Zeichnung).
   rosa, spitz, wachs, lippe: Schnabelfarben.
   randband: Decken, die angelegt am unteren Flügelrand liegen (a darunter), bekommen ar + 10 (weißer Rand der Ringeltaube). */
"use strict";
const { klemm, mi, auf, V, tafel: linear, rausch } = require("../rechnen.js"), B = require("../bau.js"), { kugel, kegel, weich, wuerfel } = B;
require("../../../js/greif3d.js");
module.exports = (S, kleid) => {
const BR = S.breit || 1, KK = S.kopf || .9, KM = S.kopfmitte || [11.6, 21.45], KB = S.kopfbreit || 1;
const W = l => [KM[0] + KK * (l[0] - 6.2), KM[1] + KK * (l[1] - 33.4), KK * l[2]], L = p => [6.2 + (p[0] - KM[0]) / KK, 33.4 + (p[1] - KM[1]) / KK, p[2] / KK];

/* ==================== 1. Körper ==================== */
const SR = S.schwanzrichtung || [-.92, -.39];
/* S.achse: neun Punkte [x, y, oben, unten, seitlich] vom Schwanzansatz zum Hinterkopf, der letzte folgt dem Kopf */
const ACHSE = [...(S.achse || [[-14.4, 6.0, 1.9, 2.0, 2.0], [-11.0, 6.8, 3.4, 3.4, 3.4], [-7.0, 7.9, 5.0, 4.8, 4.9], [-2.6, 9.2, 6.3, 6.1, 6.4], [2.4, 10.6, 6.7, 6.9, 6.8], [6.6, 12.9, 5.7, 6.8, 5.8], [9.3, 15.8, 4.1, 5.6, 4.0], [10.8, 18.8, 3.2, 3.8, 2.9]]), [KM[0] - .7, KM[1] - .7, 2.9 * KK, 2.9 * KK, 2.8 * KK]].map((a, i) => [a[0], a[1], a[2] * (i < 8 ? BR : 1), a[3] * (i < 8 ? BR : 1), a[4] * (i < 8 ? BR : 1)]);
const SK = { HUEFTE: [-.4, 7.6], KNIE: [1.6, 5.4, 3.4], FERSE: [-.6, 2.2, 2.9], FUSS: [1.0, .5, 2.9], HALS_A: [6.8, 13.0], HALS_TA: [.6, .8], HALS_H: [KM[0] - .9, KM[1] - 1.4], HALS_TH: [.45, .89], SCHWANZ: [-13.6, 6.4], KIEFER: W([6.9, 32.4, 0]).slice(0, 2), SCHNABEL: W([12.4, 31.2, 0]).slice(0, 2), ACHSE: ACHSE.map(a => a.slice(0, 2)), ...S.sk };
const { lage, rumpf } = B.achse(ACHSE);
/* Schnabel im Kopfmaß, t 0 am Ansatz (unter den Federn) bis 1 an der Spitze: kurz, abwärts geneigt, hinten die aufgewölbte Wachshaut, davor eine Einschnürung, dann die verdickte, gebogene Spitze */
const SB = { x: 8.6, lang: 4.0, hoch: 1, tief: 1, dick: 1, ...S.schnabelform };
const SX = t => SB.x + SB.lang * t, tvon = x => klemm((x - SB.x) / SB.lang), kante = t => 32.75 - 1.15 * t - .45 * t ** 4;
const first = t => kante(t) + SB.hoch * linear([[0, 1.35], [.22, 1.38], [.40, 1.22], [.52, .80], [.64, .56], [.77, .60], [.87, .52], [.95, .32], [1, .02]], t);
const kinn = t => kante(t) - .02 - SB.tief * linear([[0, 1.0], [.3, .74], [.55, .46], [.75, .38], [.9, .2], [1, 0]], t);
const halb = t => SB.dick * linear([[0, 1.05], [.3, .78], [.5, .48], [.66, .32], [.82, .32], [.93, .2], [1, .03]], t);
/* unter dem Auge zum Schnabel hin schmal (Kopfmaß) */
const schmal = l => [l[0], l[1], l[2] * (1 + .5 * auf(7.2, 9.0, l[0]) * auf(33.2, 32.0, l[1]) * auf(27.4, 30.6, l[1]))];
/* Kopf: klein und rund, hohe steile Stirn, weiches Kinn */
function kopf0(p) { const q = [p[0], p[1], Math.abs(p[2])];
  let d = kugel(p, [5.9, 33.55, 0], [3.6, 2.95, 3.0], -.08); d = weich(d, kugel(p, [6.2, 32.3, 0], [3.0, 2.5, 2.9], -.1), 1.2); d = weich(d, kugel(p, [7.8, 33.35, 0], [2.0, 1.85, 1.85], -.22), 1.1);
  d = weich(d, kegel(p, [8.0, 32.9, 0], [9.2, 32.4, 0], 1.35, .72)[0], .8);
  d = -weich(-d, kugel(q, [8.2, 34.05, 3.15], [1.3, .9, .8], 0), .6); return d; }
const kopf = p => KK * kopf0(schmal(L(p)));
const kopfW = p => { const l = schmal(L(p)); return KK * kopf0(l); };
const bein = (p, s) => kegel(p, [SK.KNIE[0] - .9, SK.KNIE[1] + .9, SK.KNIE[2] * s * .92 * BR], [SK.FERSE[0] + .35, SK.FERSE[1] + .6, SK.FERSE[2] * s], 2.4 * BR, .75);
const genau = p => { let d = rumpf(p); if (p[1] > KM[1] - 5.5) d = weich(d, kopf(p), 2.3); if (p[1] < SK.KNIE[1] + 4) for (const s of [1, -1]) d = weich(d, bein(p, s)[0], 1.3); return d; };
const KISTE = [[-18, KM[0] + 8], [2, KM[1] + 5.5], [-10, 10]], { feld, normal } = B.feld(genau, KISTE);
const bogen = B.bogen(SK);
/* Mundspalt im Kopfmaß: vom Zahn am Schnabel zum Winkel unter dem vorderen Augenrand */
const WK = 8.8, SPALT = [...[.5, .4, .3, .2, .1, 0].map(t => [SX(t), kante(t)]), [WK, 32.74], [7.0, 32.6]];
const spaltL = x => { if (x >= SPALT[0][0]) return SPALT[0][1]; for (let i = 1; i < SPALT.length; i++) if (x >= SPALT[i][0]) { const a = SPALT[i], b = SPALT[i - 1]; return mi(a[1], b[1], (x - a[0]) / (b[0] - a[0])); } return SPALT[SPALT.length - 1][1]; };
const WINKEL = W([WK, 0, 0])[0], spalt = x => W([0, spaltL(6.2 + (x - KM[0]) / KK), 0])[1];
const WEICH = .7, kiefer = (x, unten, dy = 0) => { const g = auf(7.5, WK, x), t = klemm((x - WK) / WEICH), r = .5 * Math.sqrt(1 - (1 - t) ** 2), n = auf(1.0, 0, dy); return unten ? g * mi(1, .5 + r, n) : g * (.5 - r) * n; };
function knochen(p, seite) {
  if (p[1] < SK.KNIE[1] + 2.4 && p[0] > -7) { const s = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, s); if (d < .4 && (t > .25 || rumpf(p) > .2)) return [0, s > 0 ? 8 : 9, auf(.05, .6, t)]; }
  if (p[1] < SK.HALS_A[1] - 2.5 || p[0] < -4) return p[0] < SK.SCHWANZ[0] + 1 ? [0, 10, auf(SK.SCHWANZ[0] + 1, SK.SCHWANZ[0] - 1, p[0])] : [0, 0, 0];
  let b = 0, d = 1e9; for (let i = -12; i <= 60; i++) { const t = i / 48, c = t < 0 ? V.p([...SK.HALS_A, 0], [...SK.HALS_TA, 0], t * 6) : t > 1 ? V.p([...SK.HALS_H, 0], [...SK.HALS_TH, 0], (t - 1) * 5) : bogen(t), e = Math.hypot(p[0] - c[0], p[1] - c[1]); if (e < d) { d = e; b = t; } }
  const l = L(p), starr = auf(1.4, .5, kopf(p)) * auf(28.2, 31.4, l[1] + .7 * (l[0] - 6)); b = Math.max(klemm(b) * .92, starr); const k = klemm(b) * 6, i = Math.min(5, Math.floor(k));
  if (k > 5.9 && l[0] > 6.6) { const dy = l[1] - spaltL(l[0]), u = seite === undefined ? dy < 0 : seite < 0; return [6, 7, kiefer(l[0], u, Math.abs(dy)) * auf(5.9, 6, k) * auf(28.8, 30.2, l[1] + .4 * (l[0] - 8))]; }
  return [i, i + 1, k - i];
}
const K = { SK, WINKEL, spalt, kiefer, feld, normal, rumpf, kopf, bein, lage, knochen, bogen, KISTE };

/* ==================== 2. Kopf: Auge, Schnabel, Mund, Lidring (alles im Kopfmaß, gitter setzt um) ==================== */
const LIPPE = S.lippe || [132, 100, 108], HAUT = S.wachs || [194, 182, 182], ROSA = S.rosa || [186, 110, 112], GELB = S.spitz || [232, 168, 58], HORN = ROSA;
function auge(feld, normal) { const [x, y] = W([...(S.augenort || [8.0, 33.95]), 0]); let z = 6; while (feld([x, y, z]) > 0 && z > 0) z -= .01; const n = normal([x, y, z]), N = V.e([n[0] * .62 + .36, n[1] * .35 - .02, n[2]]), r = S.auge || .68; return { ort: [x, y, z + .12], n: N, m: V.p([x, y, z + .12], N, -.80 * r), r, iris: S.iris || [226, 206, 128], pupille: S.pupille || .44, ...S.augeextra }; }
const obB = x => halb(tvon(x)), unB = x => halb(tvon(x)) * .93;
function schnabel(feld, normal) {
  const M = { P: [], N: [], C: [], K: [], D: [] }, G = B.gitter(M);
  const gitter = (P, w, farbe, kn, zu) => G(P.map(W), w, (p, i) => farbe(P[i], i), kn, i => W(zu(i)));
  /* Oberschnabel: Querschnitt mit gerundetem First, Farbe vom Ansatz zur Spitze (S.schnabelfarbe(t, hoch) möglich) */
  /* Wachshaut hinten oben kreideweiß, darunter rosa, die Spitze gelb */
  const SF = S.schnabelfarbe || ((t, h, oben) => { const c = V.mi(ROSA, GELB, auf(.5, .68, t)); return oben ? V.mi(c, HAUT, auf(.62, .46, t) * auf(.2, .5, h)) : c; });
  { const P = [], w = 33, H = 60, m = []; for (let i = 0; i < H; i++) { const t = (i / (H - 1)) ** .9, f = first(t), k = kante(t), b = halb(t); for (let j = 0; j < w; j++) { const a = Math.PI * j / (w - 1), s = Math.sin(a), c = Math.cos(a); P.push([SX(t), mi(k, f, s ** .95), b * Math.sign(c) * Math.abs(c) ** .82]); m.push([SX(t) - .01, mi(k, f, .3), 0]); } }
    gitter(P, w, (p, i) => SF((Math.floor(i / w) / (H - 1)) ** .9, Math.sin(Math.PI * (i % w) / (w - 1)), true), 6, i => m[i]); }
  /* Unterschnabel */
  { const P = [], w = 19, H = 40, m = []; for (let i = 0; i < H; i++) { const t = i / (H - 1) * .97, o = kante(t) - .015, k = kinn(t), b = halb(t) * .93 * Math.sqrt(klemm((1 - t / .97) * 12)); for (let j = 0; j < w; j++) { const a = Math.PI * j / (w - 1); P.push([SX(t), mi(o, k, Math.sin(a) ** .85), b * Math.cos(a)]); m.push([SX(t), o + .02, 0]); } } gitter(P, w, (p, i) => SF(Math.floor(i / w) / (H - 1), Math.sin(Math.PI * (i % w) / (w - 1)), false), 7, i => m[i]); }
  const VORN = SX(.45), lippe = (x, unten) => { let z = 4.5; const y = spaltL(x); while (feld(W([x, y, z])) > 0 && z > .2) z -= .01; return mi(z * .92 - .04, unten ? unB(x) : obB(x), auf(8.9, 9.8, x)); };
  for (const s of [1, -1]) { const H = 41, w = 11, P = [], m = [], kn = []; for (let i = 0; i < H; i++) { const e = i / (H - 1) * 2 - 1, u = e > 0, t = Math.abs(e), x = WK + (VORN - WK) * t ** 1.4, an = Math.PI / 2 * (1 + Math.sign(e) * auf(0, .9, x - WK)), y = spaltL(x), z = lippe(x, u), nn = V.e(V.mi(normal(W([x, y, z])), [0, 0, 1], auf(9.2, 10.1, x))), r = mi(.045, u ? .045 : .04, auf(0, .7, t)) * Math.sqrt(Math.max(.004, 1 - t ** 6)), auss = [Math.cos(an) * .12 - Math.sin(an), Math.cos(an), 0], A = V.e(V.p(auss, nn, -V.k(auss, nn))), c = V.p(V.p([x, y, z], nn, .05 * (1 - .6 * auf(8.8, 9.4, x))), A, r * .7);
      for (let j = 0; j < w; j++) { const a = 2 * Math.PI * j / (w - 1), p = V.p(V.p(c, A, r * Math.cos(a)), nn, r * .8 * Math.sin(a)); P.push([p[0], p[1], s * p[2]]); m.push([c[0], c[1], s * c[2]]); kn.push(6 + kiefer(x, u)); } } gitter(P, w, (p, i) => { const e = Math.abs(Math.floor(i / w) / (H - 1) * 2 - 1); return V.mi(LIPPE, HORN, auf(.35, .8, e)); }, kn, i => m[i]); }
  for (const u of [false, true]) { const H = 26, w = 13, P = [], m = [], kn = [], hinten = 7.0, vorn = SX(.9); for (let i = 0; i < H; i++) { const x = mi(hinten, vorn, i / (H - 1)), y = x > SB.x ? kante(tvon(x)) : spaltL(x), z = x < WK ? lippe(WK, u) * Math.sqrt(klemm((x - hinten) / (WK - hinten))) : x > VORN ? (u ? unB(x) : obB(x)) * .94 : lippe(x, u) * .985;
      for (let j = 0; j < w; j++) { const q = j / (w - 1) * 2 - 1, wo = .28 * (1 - q * q) * auf(hinten, 8.1, x) * (u ? mi(1, .12, auf(8.3, 9.2, x)) : 1) * auf(vorn, 10.5, x); P.push([x, y + (u ? -.8 * wo : wo), z * q]); m.push([x, y + (u ? -3 : 3), 0]); { const xi = x - .8 * (1 - q * q); kn.push(6 + (xi < WK ? .5 : kiefer(xi, u))); } } }
    gitter(P, w, p => V.mi([52, 30, 30], S.rachen || [118, 74, 72], auf(8.0, 9.4, p[0]) * auf(13, 11, p[0])), kn, i => [P[i][0], P[i][1] + (u ? -6 : 6) - (u ? -3 : 3), 0]); }
  /* Zunge */ { const H = 12, w = 9, P = [], m = []; for (let i = 0; i < H; i++) { const t = i / (H - 1), x = mi(8.4, 11.3, t), b = .24 * Math.sqrt(Math.max(0, 1 - t ** 5)) + .01, y = spaltL(x) - .12 * (1 - t) - .03; for (let j = 0; j < w; j++) { const a = Math.PI * j / (w - 1); P.push([x, y + .1 * Math.sin(a) - .03 * Math.sin(a) ** 6, b * Math.cos(a)]); m.push([x, y - .5, 0]); } } gitter(P, w, p => V.mi([70, 40, 40], S.zunge || [128, 88, 84], auf(8.4, 9.6, p[0])), 7, i => m[i]); }
  /* Lider: schmaler Hautring */
  const A = auge(feld, normal), f0 = A.r / 1.06; for (const s of [1, -1]) { const n = [A.n[0], A.n[1], s * A.n[2]], X = V.e(V.x([0, 1, 0], n)), Y = V.x(n, X), vs = Math.sign(X[0]), w = 12, H = 57, P = [], m = [], f = []; for (let i = 0; i < H; i++) { const a = 2 * Math.PI * i / (H - 1), si = Math.sin(a), co = Math.cos(a), o1 = auf(-.05, .6, si), d = V.m(V.p(V.m(X, co * .78), Y, si * mi(.74, .62, auf(-.2, .4, si)) - co * vs * .05), f0), rho = V.l(d), h = Math.sqrt(Math.max(.01, A.r ** 2 - rho ** 2)), c = [A.m[0], A.m[1], s * A.m[2]], e = V.e(d); for (let j = 0; j < w; j++) { const t = j / (w - 1), br = mi(.24, .20, o1) * f0 * (S.ringbreit || .6), k = klemm(t / .5), aus = t < .55 ? br * k / 1.1 : br * (1 + (t - .55) * 2.2), hoch = Math.max(h - .06, t < .1 ? 0 : .80 * A.r - .07) + .11 * Math.sin(Math.PI * .5 * Math.min(1, k * 1.6)); let p = V.p(V.p(c, e, rho + aus), n, hoch); if (t > .6) { let g = [p[0], p[1], Math.abs(p[2])]; for (let q = 0; q < 3; q++) g = V.p(g, normal(g), -feld(g) + .05); g[2] *= s; p = V.mi(p, g, auf(.7, 1.0, t)); } if (t > .1 && t < .7) { const g = [p[0], p[1], Math.abs(p[2])], d = .03 - feld(g); if (d > 0) { const q = V.p(g, normal(g), d); q[2] *= s; p = q; } } P.push(p); m.push(c); const ring = S.ring || [168, 166, 160]; f.push(t > .72 ? V.mi(ring, S.ringaussen || V.m(ring, .8), auf(.72, 1, t)) : t < .12 ? [52, 50, 52] : V.mi(ring, V.m(ring, .8), o1 * .6)); } } G(P, w, (p, i) => f[i], 6, i => m[i]); }
  return M;
}
const imSchnabel = l => { if (l[0] < 9.3) return false; const t = tvon(l[0]); return l[0] > 10.3 || l[1] < first(t) - .02 && l[1] > kinn(t) + .02 && Math.abs(l[2]) < halb(t) + .04; };
const kahl = (p, A) => { const l = L(p); return Math.hypot(p[0] - A.ort[0], p[1] - A.ort[1], Math.abs(p[2]) - A.ort[2]) < A.r * 1.06 || imSchnabel(l) || l[0] > WK - .1 && Math.abs(l[1] - spaltL(l[0])) < .11; };

/* ==================== 3. Kleingefieder ==================== */
/* wo auf dem Vogel: u Lage auf der Achse (0 Schwanz, 8 Kopf), v 1 Rücken bis -1 Bauch, bein 0 bis 1 */
function wo(p, n) { const s = lage(p), x = p[0] - s.c[0], y = p[1] - s.c[1], b = x * s.n[0] + y * s.n[1], r = Math.hypot(b, p[2]) || 1, se = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, se), amBein = p[1] < SK.KNIE[1] + 1.4 ? auf(.6, .1, d) * auf(-.4, .4, rumpf(p)) : 0, l = L(p); return { u: s.u, v: b / r, bein: amBein, t, kopf: auf(1.1, .2, kopf(p)) * auf(29.5, 31, l[1] + .3 * (l[0] - 6)), s, l }; }
const SCHN = W([9.6, 32.6, 0]);
const laenge = (p, n, A) => { const w = wo(p, n), l = w.l, schn = Math.hypot(p[0] - SCHN[0], p[1] - SCHN[1], p[2]); let Le = linear([[0, 3.2], [1.5, 3.2], [3, 3.0], [4.5, 2.7], [5.3, 2.2], [6, 1.7], [7, 1.3], [8, 1.0]], w.u); Le = mi(Le, linear([[0, .3], [1.6, .38], [3, .52], [4.4, .75], [8, 1.2]], schn), w.kopf); Le = mi(Le, mi(2.4, 1.3, w.t), w.bein); Le *= 1 + .25 * auf(.5, 1.3, spaltL(l[0]) - l[1]) * auf(30, 30.8, l[1]) * auf(7.0, 8.0, l[0]); Le = mi(Le, Math.min(Le, .5), auf(8.1, 8.9, l[0]) * auf(.1, .4, spaltL(l[0]) - l[1]) * auf(27.5, 28.5, l[1])); const a = Math.hypot(p[0] - A.ort[0], p[1] - A.ort[1], Math.abs(p[2]) - A.ort[2]); return mi(Math.min(Le, .36), Le, auf(1, 2.1, a)) * (S.kurz ? S.kurz(p) : 1); };
const abstand = p => p[1] < SK.KNIE[1] - 1 && p[0] > -6 && bein(p, p[2] < 0 ? -1 : 1)[0] < .4 ? .21 : mi(.262, .15, auf(30, 32, L(p)[1])) * (S.kurz && S.kurz(p) < 1 ? .85 : 1);
function strich(p, n, A) {
  const w = wo(p, n), s = w.s, l = w.l; let d = V.m(s.t, -1); if (w.kopf > 0) { const q = W([10.2, 32.5, 0]), x = V.e([p[0] - q[0], p[1] - q[1], p[2]]); d = V.e(V.mi(d, V.p(x, [-.1, -.25, 0]), w.kopf)); }
  if (w.v < 0 && w.u > 1.5) d = V.p(d, [0, -.25, 0]); if (w.bein > 0) { const se = Math.sign(p[2] || 1); d = V.mi(d, V.e(V.p([SK.FERSE[0], SK.FERSE[1], SK.FERSE[2] * se], [SK.KNIE[0], SK.KNIE[1], SK.KNIE[2] * se], -1)), w.bein); d = V.p(d, [-.1, -.7, 0], w.bein * auf(.1, .8, w.t)); }
  const e = [p[0] - A.ort[0], p[1] - A.ort[1], p[2] - Math.sign(p[2] || 1) * A.ort[2]], le = V.l(e); d = V.p(V.e(d), V.e(e), .8 * auf(2.0, .9, le) * auf(.75, .1, e[1] / le)); d = V.e(V.p(d, n, -V.k(d, n)));
  const dy = l[1] - spaltL(l[0]); if (l[0] > WK - .5 && l[0] < 9.6 && Math.abs(dy) < 1.0) { const weg = V.p([0, Math.sign(dy), 0], n, -n[1] * Math.sign(dy)), e2 = V.e(weg), hin = V.k(d, e2); if (hin < .12) d = V.p(d, e2, (.12 - hin) * auf(1.0, .35, Math.abs(dy))); }
  return V.e(d);
}
function farbe(p, n, A, zz) {
  const w = wo(p, n), r = rausch(p[0] * .8 + 9, p[1] * .8, p[2] * .8 + 40), z = zz(), el = [(p[0] - A.ort[0]) / KK, (p[1] - A.ort[1]) / KK];
  const kf = () => S.kopffarbe({ x: el[0], y: el[1], z, r, l: w.l, q: Math.abs(p[2]) / KK, zz, p });
  const h = S.hals && p[1] > SK.HALS_A[1] && p[0] > 2 && S.hals(p, z, r, zz, n); if (h) return h;
  if (w.kopf > .5) return kf();
  if (w.bein > .35) return S.hose({ z, r, t: w.t, zz });
  if (w.v < -.25 && w.u < 1.7) return S.steiss({ z, r });
  if (w.v > .30 - .12 * auf(5, 7, w.u)) return S.ruecken({ p, u: w.u, v: w.v, z, r, zz });
  return S.unten({ p, L: laenge(p, n, A), u: w.u, v: w.v, z, r, zz, h: w.u + (r - .5) * 1.1 - .35 * w.v, mitte: auf(.2, -.55, w.v) });
}
/* Schulterfedern über dem Flügel (Bürzel und Schwanzansatz) und Unterschwanzdecken */
function reihen(feld, normal) {
  const R = [], T = V.e([...SR, 0]), O = [-T[1], T[0], 0], haft = p => { for (let i = 0; i < 6; i++) p = V.p(p, normal(p), -feld(p) * .8); return p; };
  const lege = (x, y, z, Le, unten, spreiz, f) => { let p = [x, y, z]; if (unten === false) p = haft(p); else for (let i = 0; i < 8; i++) p = V.p(p, V.e([0, 1, 2].map(k => rumpf(p.map((x, j) => x + (j === k ? .1 : 0))) - rumpf(p.map((x, j) => x - (j === k ? .1 : 0))))), -rumpf(p) * .8); const n0 = V.e(V.p(V.m(O, unten === false ? -1 : 1), [0, 0, z * .28])), d = V.e(V.p(V.p(T, O, unten || 0), [0, 0, z * spreiz])), n = V.e(V.p(n0, d, -V.k(n0, d))); R.push([p, { d, n, L: Le, fall: 0, f }]); };
  let k = 0; const z1 = () => (++k * .6180339) % 1;
  for (let r = 0; r < 7; r++) for (let i = 0; i < 7; i++) { const z = (i - 3.25 + (r % 2) * .5) * .55; lege(SK.SCHWANZ[0] - .4 + r * .8, SK.SCHWANZ[1] - 2.0 + r * .06, z * .9 * BR, 5.6 - r * .28, Math.min(r * .06, .24), .05, S.steiss({ z: z1(), r: z1() })); }
  for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) { const z = (i - 3 + (r % 2) * .5) * .52; lege(SK.SCHWANZ[0] - .2 + r * 1.2, SK.SCHWANZ[1] + 1.6 + r * .75, z * 1.2 * BR, 4.8 - r * .4, false, .06, S.buerzel({ z: z1() })); }
  /* Nasenborsten: nach vorn gerichtete Federn, die den Schnabelansatz bedecken (S.borsten Länge, 0 keine) */
  const nb = 0; if (nb) for (let r = 0; r < 7; r++) for (let i = 0; i < 13; i++) { const a = mi(.10, .90, (i + (r % 2) * .5) / 12.5) * Math.PI, x = 9.0 + r * .2, t = tvon(x), h = kante(t) + .1, q = [x, h + (first(t) - h) * Math.sin(a) ** .95, halb(t) * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** .82], n0 = V.e([.0, Math.sin(a), Math.cos(a) * 1.1]), d = V.e([1, -.10 * Math.sin(a) + .10 * (1 - Math.sin(a)), -.10 * Math.cos(a) + (z1() - .5) * .12]), n = V.e(V.p(n0, d, -V.k(n0, d))); R.push([W([q[0], q[1] + .05 * n[1], q[2] + .05 * n[2]]), { d, n, L: nb * KK * (.75 + .4 * z1()) * mi(1, .72, r / 6) * mi(.72, 1, Math.sin(a)), fall: .05, f: S.borste({ z: z1() }) }]); }
  return R;
}

/* ==================== 4. Flügel und Schwanz ==================== */
const FR = S.flrichtung || [-.906, -.423], ACHSE0 = S.bug || [8.0, 16.8], AD = FR, AN = [FR[1], -FR[0]], FZ = S.flz || .93;
const HM = [[-4, .1], [2, -.25], [8, -.45], [14, -.25], [19, .1], [24, .2], [32, -.7], [40, -1.8]], HH = [[-5, 2.0], [-3, 3.0], [-1, 3.9], [1, 4.5], [3, 5.0], [6, 5.25], [9, 5.3], [14, 4.8], [20, 3.7], [26, 2.7], [32, 2.0], [40, 1.6]].map(a => [a[0] * mi(1, FZ, .6), a[1] * BR * 1.0]), HB = [[-5, 2.1], [-3.5, 2.9], [-2, 3.9], [0, 5.2], [2, 5.9], [5, 6.2], [9, 6.0], [14, 5.2], [19, 4.1], [24, 3.2], [30, 2.4], [40, 1.8]].map(a => [a[0], a[1] * BR * 1.17]);
const { quer } = Greif3d.huellen({ ACHSE0, AD, AN, HM, HH, HB }), tafel = Greif3d.tafel;
const HANDG = [-2, 19], SPITZE = [.2, 27], PLF = S.hand || 1, TF = S.tief || 1;
const FEDERN = (() => {
  const F = [], neu = (g, i, f, z, o, Be, extra = {}) => F.push({ g, i, f, z, o, B: Be, ...extra });
  const arm = f => { const T = [[-.6, 19.1], [1.4, 14.4], [3.0, 9.3], [3.6, 5], [3.4, .8]], u = f * 4, i = Math.min(3, Math.floor(u)), t = u - i; return [mi(T[i][0], T[i + 1][0], t), mi(T[i][1], T[i + 1][1], t)]; }, vorn = Y => Y < 19 ? mi(-1.6, -3.0, auf(0, 12, Y)) : mi(-3.0, -.2, (Y - 19) / 9);
  /* runde Hand mit gefingerten äußeren Schwingen */
  const PL = S.hand10 || [15.5, 16.5, 18, 20, 22.6, 25.6, 28.6, 31, 31.4, 27], PW = [9, 13.5, 19, 25.5, 33, 41, 49.5, 58, 67, 76], FI = S.finger ?? 0;
  for (let i = 0; i < 10; i++) { const f = i / 9, zt = (S.zu10 || [25.5, 27.2, 28.9, 30.6, 32.3, 34.0, 35.6, 36.8, 37.0, 33.5])[i] * FZ; neu(0, i, f, { a: [mi(9, 6, f), mi(-1.9, -3.4, f)], b: [zt, quer(zt, mi(.85, .25, f))], h: .02 + .02 * f }, { p: [mi(HANDG[0] + 1.0, SPITZE[0], f), mi(HANDG[1] + .9, SPITZE[1], Math.pow(f, .85))], w: PW[i], L: PL[i] * PLF, h: -.035 * i }, i > 9 - FI ? 1.4 : 2.2, { finger: i > 9 - FI ? 1 : 0, weit: i > 9 - FI ? 1.5 : 1.46 }); }
  const NA = 13; for (let i = 0; i < NA; i++) { const f = i / (NA - 1), s = auf(.62, 1, f), zt = mi(21.5, 27.8, auf(0, .62, f)) * FZ - 5.0 * s + .3 * wuerfel(i, 1); neu(i > 9 ? 6 : 1, i, f, { a: [mi(5, 9.5, f), quer(8, mi(-.52, .85, f) + .2 * auf(.7, 1, f))], b: [zt, quer(zt, mi(-.72, 1.1, Math.pow(f, .9)) + .28 * auf(.72, 1, f))], h: .14 + .011 * i }, { p: arm(f), w: mi(9, -6, f), L: (mi(18.6, 18.0, f) - 5.0 * s + .6 * Math.sin(Math.PI * f)) * TF, h: .02 + .03 * i }, i > 9 ? 1.9 : 1.85); }
  for (let i = 0; i < 10; i++) { const f = i / 9; neu(2, i, f, { a: [mi(4.6, 3.4, f), mi(-2.6, -3.7, f)], b: [mi(14.5, 12.8, f) * FZ, mi(-2.7, -3.5, f)], h: .28 }, { p: [mi(HANDG[0] + .3, SPITZE[0] - .4, f), mi(HANDG[1] + .6, SPITZE[1] - .4, f)], w: mi(14, 78, Math.pow(f, 1.1)), L: mi(7.0, 6.6, f) * TF, h: .28 }, 1.05, { art: 1 }); }
  for (let i = 0; i < 3; i++) neu(5, i, i / 2, { a: [3.0, -2.8 - .1 * i], b: [10 - 1.7 * i, -3.3 - .1 * i], h: .34 + .05 * i }, { p: [-2.2, 19.6 + .3 * i], w: 60 + 7 * i, L: 6.2 - 1.1 * i, h: .4 + .06 * i }, .8);
  const reihe = (n, art, z0, z1, bo, L0, Be, vo, ho) => { for (let i = 0; i < n; i++) { const k = art * 17 + i, f = klemm((i + (art % 2) * .5) / (n - .5)), r = arm(f), x = mi(r[0], vorn(r[1]), vo), L1 = L0 * (1 + .08 * wuerfel(k, 2)), zt = (mi(z0, z1, f) + bo * Math.sin(Math.PI * f) + .36 * wuerfel(k, 3) + (art > 3 ? 1.3 * Math.pow(1 - f, 3) : 0)) * FZ, a = mi(-.60, .86, f) + .035 * wuerfel(k, 4); neu(2, i, f, { a: [zt - L1, quer(Math.max(1, zt - L1), a * .98)], b: [zt, quer(Math.max(1, zt), a)], h: .28 + .05 * (art - 2) }, { p: [x, mi(r[1], r[1] * 1.03, vo)], w: mi(10, -6, f) + 3 * wuerfel(k, 5), L: L0 * mi(1, .84, auf(.7, 1, f)) * (1 + .05 * wuerfel(k, 6)) * TF, h: ho + .012 * i }, Be * (1 + .12 * wuerfel(k, 7)), { art: S.randband && a < S.randband ? art + 10 : art, weit: 1.9 - .06 * art }); } };
  reihe(11, 2, 15.4, 20.4, .6, 8.2, .86, .08, .46);
  reihe(9, 3, 12.0, 16.4, .7, 6.0, 1.0, .30, .60);
  reihe(8, 4, 9.4, 12.9, .65, 4.8, 1.02, .46, .66); reihe(8, 5, 7.1, 9.9, .55, 4.2, .98, .585, .61); reihe(8, 6, 5.1, 7.3, .45, 3.7, .92, .71, .56); reihe(8, 7, 3.5, 5.0, .4, 3.2, .87, .835, .51); reihe(8, 8, 2.0, 2.9, .3, 2.8, .82, .96, .46);
  for (let r = 0; r < 5; r++) for (let i = 0; i < 14; i++) { const f = i / 13, a = arm(f), x = mi(a[0], vorn(a[1]), [.05, .28, .48, .68, .88][r]); neu(3, i, f, { a: [mi(5, 9, f), mi(-2.6, 3.4, f)], b: [mi(10, 14, f), mi(-2.6, 3.4, f)], h: .06 }, { p: [x, a[1]], w: mi(10, -6, f), L: [6.6, 5, 4.2, 3.8, 3.1][r] * TF, h: -.24 - .07 * r }, 1.25 - .07 * r, { art: r, unter: 1 }); }
  for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) { const f = i / 9; neu(3, i, f, { a: [mi(5, 4, f), mi(-2.6, -3.5, f)], b: [mi(12, 10, f), -3.1], h: .05 }, { p: [mi(HANDG[0] + .3 - r * .6, SPITZE[0] - .3 - r * .2, f), mi(HANDG[1] + .5, SPITZE[1] - .3, f)], w: mi(14, 78, Math.pow(f, 1.1)), L: mi([6.6, 4.6, 3.0][r], [5.4, 3.7, 2.6][r], f) * TF, h: -.42 - .07 * r }, 1.1, { art: 5 + r, unter: 1 }); }
  /* Marken (S.marken): eigene kleine Decken für klare Zeichnung, Flügelrand oder Binden. Angelegt von [u, a] nach [u, a] auf der Hülle (a -1 unten, 1 oben), offen von [arm f, Tiefe] nach [arm f, Tiefe] */
  for (const M of S.marken || []) for (let i = 0; i < M.n; i++) { const f = M.n > 1 ? i / (M.n - 1) : 0, u = mi(M.von[0], M.bis[0], f) * FZ, a = mi(M.von[1], M.bis[1], f), r = arm(mi(M.offen[0][0], M.offen[1][0], f)), t = mi(M.offen[0][1], M.offen[1][1], f); neu(2, 40 + i, f, { a: [u - M.L * .5, quer(Math.max(.4, u - M.L * .5), a)], b: [u + M.L * .5, quer(u + M.L * .5, a)], h: M.h }, { p: [mi(vorn(r[1]), r[0], t), r[1]], w: mi(10, -6, f), L: M.OL * (.6 + .4 * Math.sin(Math.PI * (.12 + .76 * f))), h: M.oh || .86 }, M.B, { art: M.art, weit: M.weit || 1.9 }); }
  return F;
})();
const SCHULTER = (() => { const Sc = []; for (let r = 0; r < 7; r++) for (let i = 0; i < 4; i++) { const k = r * 11 + i, f = (i + (r % 2) * .5) / 3.5, zt = [3.1, 5.2, 7.5, 9.9, 12.4, 15.1, 17.8][r] * FZ - f * [.2, .4, .65, 1.0, 1.5, 2.0, 2.4][r] + .45 * wuerfel(k, 11), Le = [4.0, 4.5, 5.0, 5.7, 6.5, 7.3, 8.0][r] * (1 + .06 * wuerfel(k, 12)), a = mi(1.50, .56, f) + .04 * wuerfel(k, 13); Sc.push({ a: [zt - Le, quer(Math.max(0, zt - Le), a + .03)], b: [zt, quer(Math.max(0, zt), a - .02)], h: [.42, .62, .72, .76, .76, .74, .7][r], B: [.9, 1.0, 1.1, 1.18, 1.25, 1.28, 1.25][r] * (1 + .08 * wuerfel(k, 14)), r, i }); } return Sc; })();
const BUERZEL = (() => { const Sc = [], Y = [[7, 5.2], [10, 4.9], [14, 4.2], [17, 3.0], [21, 1.8], [26, .35]], Z = [[7, 5.0], [12, 4.1], [15, 3.0], [19, 2.4], [26, 2.1]], C = [[7, 0], [16, .3], [26, -1.3]], pt = (u, a) => { const c = tafel(C, u), y = c + (tafel(Y, u) * BR - c) * Math.cos(a), z = tafel(Z, u) * BR * Math.sin(a); return [ACHSE0[0] + AD[0] * u + AN[0] * y, ACHSE0[1] + AD[1] * u + AN[1] * y, z]; }; [[15, 23.5, 5], [12, 20, 5], [9.4, 16, 4]].forEach(([u0, u1, n], r) => { for (let i = 0; i < n; i++) { const a = ((i + .5) / n * 2 - 1) * 1.05, e = u1 - 1.4 * a * a + .3 * wuerfel(i, r + 20); Sc.push({ P: [pt(u0, a), pt((u0 + e) / 2, a * .97), pt(e, a * .9)], w: [[.4, 1, 1], [0, .4, .9], [0, 0, .35]][r], a, r, i, B: 1.4 }); } }); return Sc; })();
/* Schwanz: lang und schmal, leicht gerundet (äußere Federn kürzer) */
const SL = S.schwanz || 17.5, SCHWANZ = { richtung: [...SR, 0], oben: [SR[1], -SR[0], 0], federn: [...Array(12)].map((_, i) => { const s = i % 2 ? 1 : -1, k = Math.floor(i / 2), f = (k + .5) / 6; return { s, k, w: [s * f * 3.0, s * f * (S.faecher || 42)], z: s * f * 1.05, dach: [s * f * .9, s * f * .12], hoch: [.4 - k * .08 - f * f * .7 - (s > 0 ? .04 : 0), .4 - k * .08 - (s > 0 ? .04 : 0)], L: SL - (S.stufe ?? .03) * k * k, B: S.schwanzbreit || 2.0, bi: -.015, zz: (i * .37 + .2) % 1, sw: .010 }; }) };

/* ==================== 6. Beine, Rumpfform im Flug, Verhalten ==================== */
const bf = S.fuss || 1;
const BEIN = { farbe: S.beinfarbe || [176, 92, 96], kralle: [70, 56, 56], knie: .40 * bf, lauf: [.55 * bf, .10, .12], sohle: .36,
  zehen: [[.42, 2.7 * bf], [0, 3.5 * bf], [-.42, 2.6 * bf]], zehR: [.45 * bf, .3 * bf, .1], hinten: [1.7 * bf, 1.5 * bf], krallen: [.6 * bf, .7 * bf, .6 * bf], krallR: [.16 * bf, .015], befiedert: null };
const FORM = { schmal: [[.94, .82, .86], [.90, .68, .82], [.88, .60, .80], [.86, .57, .80], [.86, .60, .82], [.86, .66, .82], [.90, .76, .84], [.96, .92, .88], [1, 1, .96]], beuge: [0, 0, 0, .06, .20, .40, .50, .40, 0], knieFlug: [3.4, 1.6, .42], laufFlug: .42 };
/* Tauben: kräftiger schneller Ruderschlag, kurzes Gleiten, kein Rütteln; am Boden trippeln sie mit Kopfrucken und picken, auf dem Ast gurren sie mit geblähtem Hals (Satz „taube“) */
const vhm = (a, b) => { const r = { ...a }; for (const n in b) r[n] = b[n] && typeof b[n] === "object" && !Array.isArray(b[n]) ? vhm(a[n] || {}, b[n]) : b[n]; return r; };
const VH = vhm({
  schlag: 5.0, schlagAbflug: 6.2, schlagRuettel: 6.0, bremsschlag: 6.0, nick: -.47, V: 850, V2: 780, R: 1150, ruettel: { anteil: 0 },
  flug: { hub: [.12, .10, .26], amp: [.62, .80, .52], hand: .10, dreh: [.02, .22], pfeil: [.10, .10], last: [.13, .08], faecher: [.42, .22, .9], bob: .9, kopf: [1.7, -1.6, -.05] },
  flugfuss: [[-10.4, 4.3, 1.1], [6.6, -9.4, 2.5]], beinMax: 13.0, bein: { rast: [1.2, 7.0, .8, .95, .55], streck: [-8.4, 2.8, -.9, .55, 1.15] },
  rufen: { offen: 0, takt: .8, n: 5, kehle: 3.2, kn: 0 },
  gang: { schritt: 4.2, dauer: .2, hub: .8, ruck: 1, max: 7 },
  putz: { brust: { kd: .25, kn: -1.55, kr: .10, hv: 1.9, hh: -2.2, hs: .4, plust: .28, nick: .05 }, schulter: { kd: 1.75, kn: -.8, kr: .10, hv: -1.2, hh: -1.4, hs: 2.0, plust: .15, nick: .03 }, ruecken: { kd: 2.65, kn: -.55, kr: 0, hv: -2.0, hh: -1.0, hs: 1.2, plust: .2, nick: 0 }, fluegel: { kd: 1.68, kn: -.95, kr: .26, hv: -1.1, hh: -2.0, hs: 2.7, plust: .15, nick: 0, roll: .03, fl: .38 } },
  satz: "taube"
}, S.vh || {});
const FF = VH.flugfuss[0], HU = SK.HUEFTE, FLUG = { flug: 1, nick: VH.nick, schlank: 1, fl: 1, fr: 1, al: .12, ar: .12, hl: .10, hr: .10, pl: .06, pr: .06, last: .08, faecher: .42, hv: VH.flug.kopf[0], hh: VH.flug.kopf[1], fuss: [1, -1].map(q => [HU[0] + FF[0], HU[1] + FF[1], FF[2] * q, 0, .8, 2.6]), bodenlos: true };
const WT = S.spann || 49.4, MY = 14, FLUGBILDER = { unten: [90, -78, [-2, MY, 0], WT * 1.35, FLUG], oben: [90, 78, [-2, MY, 0], WT * 1.35, FLUG], flug: [35, -16, [-2, MY, 0], WT * .98, FLUG], flugs: [0, 4, [-3, MY, 0], 29, FLUG], flugv: [90, 2, [0, MY + 2, 0], WT * .98, FLUG], foben: [85, 50, [4, MY, 0], 24, FLUG] };
const KV = W([7.6, 33.2, 0]), SV = [-6, 14, 0], PF = { flug: 1, nick: VH.nick, schlank: 1, fl: 1, fr: 1, hv: VH.flug.kopf[0], hh: VH.flug.kopf[1], fuss: FLUG.fuss, bodenlos: true }, BP = VH.putz.brust, BPH = { kd: -BP.kd, kn: BP.kn, hv: BP.hv, hh: BP.hh, hs: BP.hs, lid: .1 }, KX = KM[0] + 5, KY = 18;
const SE = SK.SCHWANZ, hinten = SE[0] + SR[0] * SL - .6, oben = KM[1] + 3.6 * KK + (S.haube || 0);
return {
  saat: 20261300 + (S.saat || 0),
  app: { bau: "greif", box: [[hinten, W([SB.x + SB.lang, 32, 0])[0] + .5], [-.8, oben]], mitte: [-3, 13, 0], stand: [SK.FUSS[0], 0, SK.FUSS[2]], spann: WT, schwanz: SL, wesen: { gleiten: S.gleiten ?? .3, gewichte: S.gewichte || {} } },
  K, auge, schnabel, kahl, GF: { laenge, abstand, strich, farbe, reihen },
  haut: { h: .34, tief: p => -.14 - .4 * auf(12, 16, p[1]) * auf(KM[1] - 1, KM[1] - 3.5, p[1]) },
  mund: { yMin: W([0, 29.6, 0])[1], innen: (x, y, z) => { const l = L([x, y, z]), t = tvon(l[0]); return l[0] >= 9.3 && l[1] < first(t) - .1 && l[1] > kinn(t) + .1 && Math.abs(l[2]) < halb(t); }, kehlAb: W([7, 0, 0])[0] },
  fl: { ACHSE0, AD, AN, HM, HH, HB, FEDERN, SCHULTER, BUERZEL, p: { schulter: [2.6, 1.2, 4.6 * BR], hand: HANDG, knick: [17, 20], hd: 19.3, ...S.flp } },
  sw: SCHWANZ, bein: BEIN, form: FORM, vh: VH, haken: {},
  schatten: { r: [32, 64], mitte: [[-5, 12], [0, 16]] }, kopfExtra: {},
  ansichten: { ...FLUGBILDER, seite: [0, 3, SV, 25, {}], links: [180, 3, SV, 25, {}], schraeg: [38, 6, SV, 25, { kd: -.2 }], vorn: [90, 4, [0, 14, 0], 20, {}], hinten: [-90, 10, [-4, 15, 0], 24, {}], schulter: [-38, 12, SV, 27, { kd: .9 }], brust: [50, 3, [6, 20, 0], 10, {}], beine: [35, 5, [0, 6, 0], 8, {}], ruecken: [-20, 50, SV, 24, {}],
    kopf: [0, 2, [KV[0], KV[1], 0], 6, {}], kopf3: [40, 3, [KV[0], KV[1], 0], 7.5, {}], kopfv: [82, 2, [KV[0], KV[1], 0], 7.5, {}], kopfo: [30, 45, [KV[0], KV[1], 0], 8, {}], kinn: [75, -40, [KV[0], KV[1], 0], 7.5, {}], offen: [40, 3, [KV[0], KV[1], 0], 7.5, { schnabel: .4, kehle: .3 }],
    fkopfs: [0, 0, [KX, KY, 0], 9, PF], fkopfo: [70, 40, [KX, KY, 0], 9, PF], fkopfu: [80, -25, [KX, KY, 0], 9, PF], brustputz: [40, 4, [9, 22, 0], 11, BPH], brustputzv: [75, 12, [9, 22, 0], 11, BPH], ...S.ansichten }
};
};

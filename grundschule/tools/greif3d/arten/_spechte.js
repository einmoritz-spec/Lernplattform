/* Gemeinsames der Spechte, keine eigene Art. Die Art-Dateien geben Maße, Farben und Muster mit, alle Maße S stehen mit Grundwert des Buntspechts unten.
   LAGE: Das Modell sitzt „liegend“ auf dem Stamm. Die Stammoberfläche ist y = 0, +x ist OBEN am Stamm, +z die rechte Seite des Vogels; App und Werkzeuge kippen Kamera und Sonne (wesen.klettern).
   Maße in Bauplan-cm (der Vogel ist 54 lang). Umriss nach Seitenfotos kletternder Buntspechte.
   Was eine Art angeben kann (S, Grundwert in Klammern):
     Körper   achse (8 Punkte [x, y, oben, unten, seitlich] vom Schwanzansatz zum Nacken), breit (1, Faktor auf den Rumpfumfang), sk (einzelne Gelenke), schwanzrichtung ([-.918, -.397])
     Kopf     kopf (1 Größe), kopfmitte ([18.1, 14.6] Welt), kopfneig (-67 Grad, der Schnabel zeigt zum Stamm und leicht nach oben), kopfbreit (1), auge (.86 Halbmesser), augenort (Kopfmaß [7.2, 33.3]), iris, pupille, ring, ringaussen, ringbreit, augeextra
              haube (0, Länge der Federn am Hinterkopf mal 1 + haube)
     Schnabel schnabelform { lang 6.4, hoch 1.4, tief 1.0, dick 1.0, first 1.25 (1 = gerade spitz), kinn 1.2, meissel .22 (Breite der Schneide), x 10.2 (Ansatz unter den Federn) }, horn, spitz oder schnabelfarbe(t, hoch, oben) → RGB, lippe, rachen, zunge, borsten (1.5 Länge der Nasenfedern, 0 keine), sperren (junge: heller Schnabelwinkel)
     Flügel   flz (.85 Länge angelegt), hand10 (zehn Längen offen), finger (5), tief (.98 Flügeltiefe offen), stauch ([.68, .72] Spannweite und Handlänge der offenen Lage), flrichtung, bug, spann (43 halbe Spannweite)
     Schwanz  schwanz (18.2 Länge), schwanzbreit (1.25 halbe Federbreite), stufe (.27, äußere Federn kürzer: stufe * k²), faecher (34 Grad)
     Beine    zehen (4, beim Dreizehenspecht 3), fuss (1 Größe), beinfarbe, bauchab (.75 Abstand der Bauchhaut zur Rinde, danach richtet sich die Höhe des ganzen Vogels)       Verhalten vh, gewichte, stimme
     Farben   kopffarbe({x, y, z, q, r, p, u, v}) x, y vom Auge aus im Kopfmaß (x zum Schnabel, y zum Scheitel), q Abstand von der Mitte; ruecken, unten({p, u, v, z, r, zz, q, x, y}), hose, steiss, buerzel, borste: je { c, rand, randb, typ, mc, w, franse, breit, heb, kehle }
              schulterfeld { von, bis, mitte, halb } weißer Schulterfleck: eigene Lage, im Muster g 2, ar 5, i ab 10
     u Lage auf der Achse: 0 Schwanzansatz, 3 bis 5 Brust und Rücken, 6 bis 8 Hals, v 1 Rücken bis -1 Bauch
   Fertige Zeichnung für schwarzweiße Spechte: spechte.bunt({ … }) (unten beschrieben), Flügel- und Schwanzmuster: spechte.muster({ … }).
   Der Kopf ist im Kopfmaß gebaut (Kopfmitte 6,2 / 33,4, Mundspalt y 32, Schnabel zeigt nach +x) und wird mit W(lokal) = Welt geneigt an seinen Platz gesetzt, L(Welt) = lokal. */
"use strict";
const { klemm, mi, auf, V, kurve, tafel: linear, rausch } = require("../rechnen.js"), B = require("../bau.js"), { kugel, kegel, weich, wuerfel } = B;
require("../../../js/greif3d.js");
const spechte = (S, kleid) => {
/* Sitzhöhe: Der ganze Vogel rückt so weit an den Stamm, dass der Bauch (Haut ohne Federn) an der engsten Stelle S.bauchab über der Rinde liegt. Alle Höhen S gelten vor dem Rücken */
const ACHSE1 = S.achse || [[-10.6, 5.9, 1.4, 1.5, 2.1], [-7.6, 6.9, 2.5, 3.5, 3.4], [-4.4, 8.0, 3.6, 5.8, 5.0], [-.8, 9.0, 4.9, 7.3, 6.0], [2.8, 10.0, 5.9, 8.3, 6.5], [6.2, 11.1, 6.1, 8.9, 6.4], [9.4, 12.4, 5.5, 8.2, 5.8], [12.2, 13.6, 4.7, 5.9, 4.6]];
const NAH = Math.max(0, Math.min(...ACHSE1.slice(2, 7).map((a, i) => { const b = ACHSE1[i + 3] || a, v = ACHSE1[i + 1], l = Math.hypot(b[0] - v[0], b[1] - v[1]); return a[1] - a[3] * (S.breit || 1) * (b[0] - v[0]) / l; })) - (S.bauchab ?? .75));
const BR = S.breit || 1, KK = S.kopf || 1, KM = (S.kopfmitte || [18.1, 14.6]).map((x, i) => x - i * NAH), KB = S.kopfbreit || 1, KW = (S.kopfneig ?? -67) * Math.PI / 180, KC = Math.cos(KW), KS = Math.sin(KW), VOR = [KC, KS, 0], HOCH = [-KS, KC, 0];
const W = l => { const a = KK * (l[0] - 6.2), b = KK * (l[1] - 33.4); return [KM[0] + a * KC - b * KS, KM[1] + a * KS + b * KC, KK * (l[2] || 0)]; };
const L = p => { const a = (p[0] - KM[0]) / KK, b = (p[1] - KM[1]) / KK; return [6.2 + a * KC + b * KS, 33.4 - a * KS + b * KC, p[2] / KK]; };

/* ==================== 1. Körper ==================== */
const SR = (([x, y]) => { const b = y + NAH / (S.schwanz || 18.2); return [-Math.sqrt(1 - b * b), b]; })(S.schwanzrichtung || [-.918, -.397]);
const ACHSE = [...ACHSE1.map(a => [a[0], a[1] - NAH, ...a.slice(2)]), [...W([5.4, 32.4]).slice(0, 2), 3.2 * KK, 3.3 * KK, 3.3 * KK]].map((a, i) => { const k = mi(1, BR, i < 8 ? 1 : 0); return [a[0], a[1], a[2] * k, a[3] * k, a[4] * k]; });
const SB = { x: 10.2, lang: 6.4, hoch: 1.4, tief: 1.0, dick: 1.0, first: 1.25, kinn: 1.2, meissel: .22, senk: 0, ...S.schnabelform }, X0 = SB.x - 9;
const SK = { LIEGT: 1, HUEFTE: [0, 8.0 - NAH], KNIE: [3.6, 5.2 - NAH * .6, 3.5], FERSE: [1.1, 1.75, 3.9], FUSS: [4.9, .55, 3.7], HALS_A: [6.6, 11.3 - NAH], HALS_TA: [.93, .37], HALS_H: W([5.3, 31.9]).slice(0, 2), HALS_TH: [.96, .28], SCHWANZ: [-9.8, 6.5 - NAH], KIEFER: W([6.9 + X0, 32.0]).slice(0, 2), SCHNABEL: W([SB.x + SB.lang, 32]).slice(0, 2), KOPF: KM, ACHSE: ACHSE.map(a => a.slice(0, 2)), ...S.sk };
const { lage, rumpf } = B.achse(ACHSE);
/* Schnabel im Kopfmaß, t 0 am Ansatz (unter den Federn) bis 1 an der Spitze: gerade Kanten, die Spitze ein schmaler Meißel */
const SX = t => SB.x + SB.lang * t, tvon = x => klemm((x - SB.x) / SB.lang), kante = t => 32.0 - SB.senk * t * t, first = t => kante(t) + SB.hoch * Math.pow(1 - t ** SB.first, .92) + .03, kinn = t => { const q = Math.min(1, t / .985); return kante(t) - .015 - SB.tief * Math.pow(1 - q ** SB.kinn, .95); }, halb = t => SB.dick * mi(1, SB.meissel, Math.pow(t, .8)) * Math.sqrt(klemm((1 - t) * 22)) + .02;
const schmal = l => [l[0], l[1], l[2] * (1 + .75 * auf(7.0 + X0, 9.0 + X0, l[0]) * auf(33.0, 31.9, l[1]) * auf(27.4, 30.6, l[1]))];
/* Kopf: langer Schädel mit flachem Scheitel, der gerade in den First übergeht, breiter Schnabelansatz */
const [EX, EY] = S.augenort || [7.2, 33.3];
function kopf0(p) { const q = [p[0], p[1], Math.abs(p[2])], b = KB;
  let d = kugel(p, [6.1, 33.35, 0], [4.05, 3.15, 3.35 * b], -.03); d = weich(d, kugel(p, [6.0, 31.9, 0], [3.7, 2.8, 3.55 * b], -.05), 1.2); d = weich(d, kugel(p, [8.1 + X0 * .6, 33.2, 0], [2.3, 1.95, 1.8 * b], -.16), 1.0);
  d = weich(d, kegel(p, [8.0 + X0 * .8, 32.7, 0], [9.9 + X0, 32.15, 0], 1.6, 1.08 * SB.dick)[0], .9);
  d = -weich(-d, kugel(q, [EX + .2, EY + .1, 3.45 * b], [1.5, 1.0, 1.15], 0), .7); return d; }
const kopf = p => KK * kopf0(schmal(L(p)));
const bein = (p, s) => kegel(p, [SK.KNIE[0] - .6, SK.KNIE[1] + .6, SK.KNIE[2] * s * .92 * BR], [SK.FERSE[0] + .4, SK.FERSE[1] + .5, SK.FERSE[2] * s], 2.0 * BR, .85);
const amKopf = p => Math.hypot(p[0] - KM[0], p[1] - KM[1]) < 9;
const genau = p => { let d = rumpf(p); if (amKopf(p)) d = weich(d, kopf(p), 1.4); if (p[1] < SK.KNIE[1] + 4) for (const s of [1, -1]) d = weich(d, bein(p, s)[0], 1.0); return d; };
const TIP = W([SB.x + SB.lang, 32]), KISTE = [[-14, Math.max(KM[0] + 6, TIP[0] + 1)], [Math.min(-1, TIP[1] - 1), 22], [-9, 9]], { feld, normal } = B.feld(genau, KISTE);
const bogen = B.bogen(SK);
/* Mundspalt im Kopfmaß bis zum Winkel vor dem Auge */
const WK = 8.35 + X0, SPALT = [...[.35, .3, .25, .2, .15, .1, .05, 0].map(t => [SX(t), kante(t)]), [WK, 31.93], [6.8 + X0, 31.7]];
const spaltL = x => { if (x >= SPALT[0][0]) return SPALT[0][1]; for (let i = 1; i < SPALT.length; i++) if (x >= SPALT[i][0]) { const a = SPALT[i], b = SPALT[i - 1]; return mi(a[1], b[1], (x - a[0]) / (b[0] - a[0])); } return SPALT[SPALT.length - 1][1]; };
const WEICH = .8, kiefer = (x, unten, dy = 0) => { const g = auf(6.9 + X0, WK, x), t = klemm((x - WK) / WEICH), r = .5 * Math.sqrt(1 - (1 - t) ** 2), n = auf(1.0, 0, dy); return unten ? g * mi(1, .5 + r, n) : g * (.5 - r) * n; };
function knochen(p, seite) {
  if (p[1] < SK.KNIE[1] + 2.4 && p[0] > -4 && p[0] < 7) { const s = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, s); if (d < .4 && (t > .25 || rumpf(p) > .2)) return [0, s > 0 ? 8 : 9, auf(.05, .6, t)]; }
  if (p[0] < SK.HALS_A[0] - 2) return p[0] < SK.SCHWANZ[0] + 1 ? [0, 10, auf(SK.SCHWANZ[0] + 1, SK.SCHWANZ[0] - 1, p[0])] : [0, 0, 0];
  let b = 0, d = 1e9; for (let i = -12; i <= 60; i++) { const t = i / 48, c = t < 0 ? V.p([...SK.HALS_A, 0], [...SK.HALS_TA, 0], t * 6) : t > 1 ? V.p([...SK.HALS_H, 0], [...SK.HALS_TH, 0], (t - 1) * 5) : bogen(t), e = Math.hypot(p[0] - c[0], p[1] - c[1]); if (e < d) { d = e; b = t; } }
  const l = L(p), starr = auf(1.4, .5, kopf(p)) * auf(28.4, 31.2, l[1] + .25 * (l[0] - 6)); b = Math.max(klemm(b) * .92, starr); const k = klemm(b) * 6, i = Math.min(5, Math.floor(k));
  if (k > 5.9 && l[0] > 6.6 + X0) { const dy = l[1] - spaltL(l[0]), u = seite === undefined ? dy < 0 : seite < 0; return [6, 7, kiefer(l[0], u, Math.abs(dy)) * auf(5.9, 6, k) * auf(28.8, 30.2, l[1] + .4 * (l[0] - 8 - X0))]; }
  return [i, i + 1, k - i];
}
const K = { SK, WINKEL: WK, spalt: spaltL, kiefer, feld, normal, rumpf, kopf, bein, lage, knochen, bogen, KISTE, mundlage: L, mundwelt: W };

/* ==================== 2. Kopf: Auge, Schnabel, Mund, Lidring (alles im Kopfmaß, gitter setzt um) ==================== */
const HORN = S.horn || [96, 101, 108], SPITZ = S.spitz || [58, 61, 67], LIPPE = S.lippe || [88, 84, 84];
function auge(feld, normal) { const [x, y] = W([EX, EY, 0]); let z = 6; while (feld([x, y, z]) > 0 && z > 0) z -= .01; const n = normal([x, y, z]), a = n[0] * VOR[0] + n[1] * VOR[1], h = n[0] * HOCH[0] + n[1] * HOCH[1], N = V.e(V.p(V.p(V.m(VOR, a * .62 + .26), HOCH, h * .35 - .02), [0, 0, 1], n[2])), r = (S.auge || .86) * KK; return { ort: [x, y, z + .20], n: N, m: V.p([x, y, z + .20], N, -.80 * r), r, iris: S.iris || [58, 24, 20], pupille: S.pupille || .62, hoch: HOCH, ...S.augeextra }; }
const obB = x => halb(tvon(x)), unB = x => halb(tvon(x)) * .93;
function schnabel(feld, normal) {
  const M = { P: [], N: [], C: [], K: [], D: [] }, G = B.gitter(M);
  const gitter = (P, w, farbe, kn, zu) => G(P.map(W), w, (p, i) => farbe(P[i], i), kn, i => W(zu(i)));
  /* Oberschnabel: Querschnitt mit kantigem First, Farbe vom Ansatz zur Spitze */
  const SF = S.schnabelfarbe || ((t, h) => V.m(V.mi(HORN, SPITZ, auf(.1, .9, t)), mi(1.08, .86, h)));
  { const P = [], w = 33, H = 60, m = []; for (let i = 0; i < H; i++) { const t = (i / (H - 1)) ** .9, f = first(t), k = kante(t), b = halb(t); for (let j = 0; j < w; j++) { const a = Math.PI * j / (w - 1), s = Math.sin(a), c = Math.cos(a); P.push([SX(t), mi(k, f, Math.min(1, s ** 1.05)), b * Math.sign(c) * Math.abs(c) ** .95]); m.push([SX(t) - .01, mi(k, f, .3), 0]); } }
    gitter(P, w, (p, i) => SF((Math.floor(i / w) / (H - 1)) ** .9, Math.sin(Math.PI * (i % w) / (w - 1)), true), 6, i => m[i]); }
  { const P = [], w = 19, H = 40, m = []; for (let i = 0; i < H; i++) { const t = i / (H - 1) * .985, o = kante(t) - .015, k = kinn(t), b = halb(t) * .93; for (let j = 0; j < w; j++) { const a = Math.PI * j / (w - 1); P.push([SX(t), mi(o, k, Math.sin(a) ** .85), b * Math.cos(a)]); m.push([SX(t), o + .02, 0]); } } gitter(P, w, (p, i) => SF(Math.floor(i / w) / (H - 1), .4 * Math.sin(Math.PI * (i % w) / (w - 1)), false), 7, i => m[i]); }
  const VORN = 10.6 + X0, A0 = 9.2 + X0, A1 = 10.1 + X0, lippe = (x, unten) => { let z = 4.5; const y = spaltL(x); while (feld(W([x, y, z])) > 0 && z > .2) z -= .01; return mi(z / 1, unten ? unB(x) : obB(x), auf(A0, A1, x)); };
  const jung = S.sperren;
  for (const s of [1, -1]) { const H = 41, w = 11, P = [], m = [], kn = []; for (let i = 0; i < H; i++) { const e = i / (H - 1) * 2 - 1, u = e > 0, t = Math.abs(e), x = WK + (VORN - WK) * t ** 1.4, an = Math.PI / 2 * (1 + Math.sign(e) * auf(0, .9, x - WK)), y = spaltL(x), z = lippe(x, u), nW = normal(W([x, y, z])), nL = [nW[0] * KC + nW[1] * KS, -nW[0] * KS + nW[1] * KC, nW[2]], nn = V.e(V.mi(nL, [0, 0, 1], auf(A0, A1, x))), r = (jung ? 2.6 : 1) * mi(.075, u ? .07 : .06, auf(0, .7, t)) * Math.sqrt(Math.max(.004, 1 - t ** 6)), auss = [Math.cos(an) * .12 - Math.sin(an), Math.cos(an), 0], A = V.e(V.p(auss, nn, -V.k(auss, nn))), c = V.p(V.p([x, y, z], nn, .05 * (1 - .6 * auf(8.8 + X0, 9.4 + X0, x))), A, r * .7);
      for (let j = 0; j < w; j++) { const a = 2 * Math.PI * j / (w - 1), p = V.p(V.p(c, A, r * Math.cos(a)), nn, r * .8 * Math.sin(a)); P.push([p[0], p[1], s * p[2]]); m.push([c[0], c[1], s * c[2]]); kn.push(6 + kiefer(x, u)); } } gitter(P, w, (p, i) => { const e = Math.abs(Math.floor(i / w) / (H - 1) * 2 - 1); return V.mi(LIPPE, HORN, auf(.35, .8, e)); }, kn, i => m[i]); }
  for (const u of [false, true]) { const H = 26, w = 13, P = [], m = [], kn = [], hinten = 6.8 + X0, vorn = SX(.93); for (let i = 0; i < H; i++) { const x = mi(hinten, vorn, i / (H - 1)), y = x > SB.x ? kante(tvon(x)) : spaltL(x), z = x < WK ? lippe(WK, u) * Math.sqrt(klemm((x - hinten) / (WK - hinten))) : x > VORN ? (u ? unB(x) : obB(x)) * .94 : lippe(x, u) * .985;
      for (let j = 0; j < w; j++) { const q = j / (w - 1) * 2 - 1, wo = .28 * (1 - q * q) * auf(hinten, 8.1 + X0, x) * (u ? mi(1, .12, auf(8.3 + X0, 9.2 + X0, x)) : 1) * auf(vorn, VORN, x); P.push([x, y + (u ? -.8 * wo : wo), z * q]); m.push([x, y + (u ? -3 : 3), 0]); { const xi = x - .8 * (1 - q * q); kn.push(6 + (xi < WK ? .5 : kiefer(xi, u))); } } }
    gitter(P, w, p => V.mi([52, 30, 30], S.rachen || [148, 92, 90], auf(8.0 + X0, 9.4 + X0, p[0]) * auf(SX(.8), SX(.4), p[0])), kn, i => [P[i][0], P[i][1] + (u ? -6 : 6) - (u ? -3 : 3), 0]); }
  /* Zunge */ { const H = 12, w = 9, P = [], m = []; for (let i = 0; i < H; i++) { const t = i / (H - 1), x = mi(8.4 + X0, SX(.55), t), b = .24 * Math.sqrt(Math.max(0, 1 - t ** 5)) + .01, y = spaltL(x) - .12 * (1 - t) - .03; for (let j = 0; j < w; j++) { const a = Math.PI * j / (w - 1); P.push([x, y + .1 * Math.sin(a) - .03 * Math.sin(a) ** 6, b * Math.cos(a)]); m.push([x, y - .5, 0]); } } gitter(P, w, p => V.mi([90, 46, 46], S.zunge || [168, 112, 108], auf(8.4 + X0, 9.6 + X0, p[0])), 7, i => m[i]); }
  /* Lider: schmaler Hautring, in Weltmaßen am geneigten Kopf */
  const A = auge(feld, normal), f0 = A.r / 1.06; for (const s of [1, -1]) { const n = [A.n[0], A.n[1], s * A.n[2]], X = V.e(V.x(HOCH, n)), Y = V.x(n, X), vs = Math.sign(V.k(X, VOR)), w = 12, H = 57, P = [], m = [], f = []; for (let i = 0; i < H; i++) { const a = 2 * Math.PI * i / (H - 1), si = Math.sin(a), co = Math.cos(a), o1 = auf(-.05, .6, si), d = V.m(V.p(V.m(X, co * .78), Y, si * mi(.74, .62, auf(-.2, .4, si)) - co * vs * .05), f0), rho = V.l(d), h = Math.sqrt(Math.max(.01, A.r ** 2 - rho ** 2)), c = [A.m[0], A.m[1], s * A.m[2]], e = V.e(d); for (let j = 0; j < w; j++) { const t = j / (w - 1), br = mi(.24, .20, o1) * f0 * (S.ringbreit || .8), k = klemm(t / .5), aus = t < .55 ? br * k / 1.1 : br * (1 + (t - .55) * 2.2), hoch = Math.max(h - .06, t < .1 ? 0 : .80 * A.r - .07) + .11 * Math.sin(Math.PI * .5 * Math.min(1, k * 1.6)); let p = V.p(V.p(c, e, rho + aus), n, hoch); if (t > .6) { let g = [p[0], p[1], Math.abs(p[2])]; for (let q = 0; q < 3; q++) g = V.p(g, normal(g), -feld(g) + .05); g[2] *= s; p = V.mi(p, g, auf(.7, 1.0, t)); } if (t > .1 && t < .7) { const g = [p[0], p[1], Math.abs(p[2])], d = .03 - feld(g); if (d > 0) { const q = V.p(g, normal(g), d); q[2] *= s; p = q; } } P.push(p); m.push(c); const ring = S.ring || [52, 47, 44]; f.push(t > .72 ? V.mi(ring, S.ringaussen || V.m(ring, .8), auf(.72, 1, t)) : t < .12 ? [18, 17, 19] : V.mi(ring, V.m(ring, .8), o1 * .6)); } } G(P, w, (p, i) => f[i], 6, i => m[i]); }
  return M;
}
const imSchnabel = l => { if (l[0] < 9.75 + X0) return false; const t = tvon(l[0]); return l[0] > 10.6 + X0 && Math.abs(l[1] - 32) < 2.5 || l[1] < first(t) - .02 && l[1] > kinn(t) + .02 && Math.abs(l[2]) < halb(t) + .04; };
const kahl = (p, A) => { const l = L(p); return Math.hypot(p[0] - A.ort[0], p[1] - A.ort[1], Math.abs(p[2]) - A.ort[2]) < A.r * 1.06 || imSchnabel(l) || l[0] > WK - .1 && Math.abs(l[1] - spaltL(l[0])) < .11; };

/* ==================== 3. Kleingefieder ==================== */
function wo(p) { const s = lage(p), x = p[0] - s.c[0], y = p[1] - s.c[1], b = x * s.n[0] + y * s.n[1], r = Math.hypot(b, p[2]) || 1, se = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, se), amBein = p[1] < SK.KNIE[1] + 1.4 && p[0] < 7 ? auf(.6, .1, d) * auf(-.4, .4, rumpf(p)) : 0, l = L(p); return { u: s.u, v: b / r, bein: amBein, t, kopf: auf(1.1, .2, kopf(p)) * auf(29.5, 31, l[1] + .3 * (l[0] - 6)), s, l }; }
const SCHN = W([9.8 + X0, 32.6, 0]), HAUBE = S.haube || 0;
const laenge = (p, n, A) => { const w = wo(p), l = w.l, schn = Math.hypot(p[0] - SCHN[0], p[1] - SCHN[1], p[2]); let Le = linear([[0, 2.9], [1.5, 2.9], [3, 2.7], [4.5, 2.4], [5.5, 2.1], [6.4, 1.7], [7.2, 1.35], [8, 1.1]], w.u) * (1 - .35 * auf(5.0, 5.6, w.u)); /* Endkappe am Schwanzansatz: kurz, sonst stehen Federn quer ab */ if (w.u < 1) Le *= 1 - .7 * auf(.55, .85, -V.k(n, w.s.t)); Le = mi(Le, linear([[0, .34], [1.6, .46], [3, .68], [4.4, .92], [8, 1.3]], schn), w.kopf); Le = mi(Le, mi(2.2, 1.2, w.t), w.bein); if (HAUBE) Le *= 1 + HAUBE * w.kopf * auf(5.2, 3.0, l[0]) * auf(32.6, 34, l[1]); Le = mi(Le, Math.min(Le, .5), auf(8.1 + X0, 8.9 + X0, l[0]) * auf(.1, .4, spaltL(l[0]) - l[1]) * auf(27.5, 28.5, l[1])); const a = Math.hypot(p[0] - A.ort[0], p[1] - A.ort[1], Math.abs(p[2]) - A.ort[2]); return mi(Math.min(Le, .34), Le, auf(1, 2.1, a)); };
const abstand = p => p[1] < SK.KNIE[1] - 1 && p[0] > -4 && p[0] < 7 && bein(p, p[2] < 0 ? -1 : 1)[0] < .4 ? .21 : mi(.262, .165, auf(.9, .2, kopf(p)) * auf(29.5, 31, L(p)[1]));
function strich(p, n, A) {
  const w = wo(p), s = w.s, l = w.l; let d = V.m(s.t, -1); if (w.kopf > 0) { const q = W([10.6 + X0, 32.7, 0]), x = V.e([p[0] - q[0], p[1] - q[1], p[2]]); d = V.e(V.mi(d, V.p(V.p(x, VOR, -.1), HOCH, -.25), w.kopf)); }
  if (w.bein > 0) { const se = Math.sign(p[2] || 1); d = V.mi(d, V.e(V.p([SK.FERSE[0], SK.FERSE[1], SK.FERSE[2] * se], [SK.KNIE[0], SK.KNIE[1], SK.KNIE[2] * se], -1)), w.bein); }
  const e = [p[0] - A.ort[0], p[1] - A.ort[1], p[2] - Math.sign(p[2] || 1) * A.ort[2]], le = V.l(e); d = V.p(V.e(d), V.e(e), .8 * auf(2.0, .9, le) * auf(.75, .1, V.k(e, HOCH) / le)); d = V.e(V.p(d, n, -V.k(d, n)));
  const dy = l[1] - spaltL(l[0]); if (l[0] > WK - .5 && l[0] < 9.8 + X0 && Math.abs(dy) < 1.0) { const ho = V.m(HOCH, Math.sign(dy) || 1), e2 = V.e(V.p(ho, n, -V.k(n, ho))), hin = V.k(d, e2); if (hin < .12) d = V.p(d, e2, (.12 - hin) * auf(1.0, .35, Math.abs(dy))); }
  return V.e(d);
}
function farbe(p, n, A, zz) {
  const w = wo(p), l = w.l, r = rausch(p[0] * .8 + 9, p[1] * .8, p[2] * .8 + 40), z = zz(), Q = { p, x: l[0] - EX, y: l[1] - EY, q: Math.abs(l[2]), l, u: w.u, v: w.v, z, r, zz, t: w.t };
  if (w.kopf > .5 || w.u > 7.3) return S.kopffarbe(Q);
  if (w.bein > .35) return S.hose(Q);
  if (w.v < -.25 && w.u < 1.7) return S.steiss(Q);
  if (w.u < 6.2 && w.v > .30) return S.ruecken(Q);
  return S.unten(Q);
}
/* Schulterfedern über dem Flügel (Bürzel und Schwanzansatz) und Unterschwanzdecken */
function reihen(feld, normal) {
  const R = [], T = V.e([...SR, 0]), O = [-T[1], T[0], 0], haft = p => { for (let i = 0; i < 6; i++) p = V.p(p, normal(p), -feld(p) * .8); return p; };
  const lege = (x, y, z, Le, unten, spreiz, f) => { let p = [x, y, z]; if (unten === false) p = haft(p); else for (let i = 0; i < 8; i++) p = V.p(p, V.e([0, 1, 2].map(k => rumpf(p.map((x, j) => x + (j === k ? .1 : 0))) - rumpf(p.map((x, j) => x - (j === k ? .1 : 0))))), -rumpf(p) * .8); const n0 = V.e(V.p(V.m(O, unten === false ? -1 : 1), [0, 0, z * .28])), d = V.e(V.p(V.p(T, O, unten || 0), [0, 0, z * spreiz])), n = V.e(V.p(n0, d, -V.k(n0, d))); R.push([p, { d, n, L: Le, fall: 0, f }]); };
  let k = 0; const z1 = () => (++k * .6180339) % 1, F = (f, u, v) => f({ z: z1(), r: z1(), u, v, zz: z1, x: -20, y: 0, q: 0, p: [-10, 5, 0], l: [0, 0, 0] });
  /* Unterschwanzdecken: dicht an der Haut, versetzt, ungleich lang und mit weichen Enden */
  for (let r = 0; r < 10; r++) for (let i = 0; i < 9; i++) { const z = (i - 4.25 + (r % 2) * .5) * .5, f = F(S.steiss, .4, -1), n0 = R.length; lege(SK.SCHWANZ[0] - .6 + r * .62, SK.SCHWANZ[1] - 1.5 - r * .02, z * .8 * BR, (5.4 - r * .22 - .30 * z * z) * (.82 + .36 * z1()), -.10, .01, { ...f, anliegend: 0, franse: .85, breit: .34, heb: .03 });
    let [p, e] = R[n0]; for (let q = 0; q < 5; q++) p = V.p(p, normal(p), -feld(p) * .8); const m = normal(p), d = V.e(V.p(V.p(e.d, [0, 0, 1], (z1() - .5) * .16), m, -V.k(e.d, m) - .05)); if (r > 4) R[n0] = [p, { ...e, d, n: V.e(V.p(m, d, -V.k(m, d))) }]; else { /* die letzten Reihen laufen von der Haut auf die Unterseite der Steuerfedern zu */
      p = [SK.SCHWANZ[0] + .1 + r * .5, SK.SCHWANZ[1] - 1.5, z * .8 * BR]; for (let q = 0; q < 6; q++) p = V.p(p, normal(p), -feld(p) * .8); const zi = V.p(V.p([...SK.SCHWANZ, z * 1.12], T, 5.6 - r * .95 - .35 * z * z + .8 * z1()), O, .92 - .06 * z * z + r * .06), g = V.p(zi, p, -1), D = V.e(g), M = V.e(V.p(normal(p), O, .5)); R[n0] = [p, { ...e, L: V.l(g), d: D, n: V.e(V.p(M, D, -V.k(M, D))) }]; } }
  for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) { const z = (i - 3 + (r % 2) * .5) * .52; lege(SK.SCHWANZ[0] - .3 + r * 1.05, SK.SCHWANZ[1] + 1.4 + r * .62, z * BR, 4.6 - r * .4, false, .06, F(S.buerzel, .3, 1)); }
  /* Nasenfedern: nach vorn gerichtet, bedecken Schnabelansatz und Nasenlöcher */
  const nb = S.borsten ?? 1.5; if (nb) for (let r = 0; r < 6; r++) for (let i = 0; i < 13; i++) { const a = mi(.08, .92, (i + (r % 2) * .5) / 12.5) * Math.PI, x = 9.0 + X0 + r * .17, t = tvon(x), h = kante(t) + .25, q = [x, h + (first(t) - h) * Math.sin(a) ** .95, halb(t) * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** .82], n0 = V.e([.0, Math.sin(a), Math.cos(a) * 1.1]), d = V.e([1, -.08 * Math.sin(a) + .06 * (1 - Math.sin(a)), -.10 * Math.cos(a) + (z1() - .5) * .12]), n = V.e(V.p(n0, d, -V.k(n0, d))), um = e => V.p(V.p(V.m(VOR, e[0]), HOCH, e[1]), [0, 0, 1], e[2]); R.push([W([q[0], q[1] + .05 * n[1], q[2] + .05 * n[2]]), { d: um(d), n: um(n), L: nb * KK * (.75 + .4 * z1()) * mi(1, .72, r / 5) * mi(.8, 1, Math.sin(a)), fall: .05, f: S.borste({ z: z1(), a: Math.sin(a) }) }]); }
  return R;
}

/* ==================== 4. Flügel und Schwanz ==================== */
const ACHSE0 = S.bug ? [S.bug[0], S.bug[1] - NAH] : [11.3, 12.3 - NAH], AD = V.e([...(S.flrichtung || [-.985, -.172]), 0]).slice(0, 2), AN = [AD[1], -AD[0]], FZ = S.flz || .85, FT = S.fluegeltief ?? .62;
const HM = [[-4, .2], [2, .2], [8, 0], [14, -.1], [19, -.1], [24, -.1], [32, -.7], [40, -1.6]], HH = (S.huelleh || [[-5, 2.2], [-3, 3.4], [-1, 4.7], [1, 5.5], [3, 5.85], [6, 5.7], [9, 5.1], [14, 3.9], [20, 2.3], [26, 1.4], [32, 1.0], [40, .8]]).map(a => [a[0], a[1] * BR]), HB = (S.huelleb || [[-5, 2.1], [-3.5, 3.2], [-2, 4.4], [0, 5.7], [2, 6.4], [5, 6.7], [9, 6.3], [14, 5.3], [19, 4.0], [24, 2.9], [30, 2.0], [40, 1.5]]).map(a => [a[0], a[1] * BR]);
const { quer, huelle } = Greif3d.huellen({ ACHSE0, AD, AN, HM, HH, HB }), tafel = Greif3d.tafel;
const HANDG = [-2, 19], SPITZE = [.2, 27], TF = S.tief || .98, [KY, KL] = S.stauch || [.68, .72];
const FEDERN = (() => {
  const F = [], neu = (g, i, f, z, o, Be, extra = {}) => F.push({ g, i, f, z, o, B: Be, ...extra });
  const arm = f => { const T = [[-.6, 19.1], [1.4, 14.4], [3.0, 9.3], [3.6, 5], [3.4, .8]], u = f * 4, i = Math.min(3, Math.floor(u)), t = u - i; return [mi(T[i][0], T[i + 1][0], t), mi(T[i][1], T[i + 1][1], t)]; }, vorn = Y => Y < 19 ? mi(-1.6, -3.0, auf(0, 12, Y)) : mi(-3.0, -.2, (Y - 19) / 9);
  const PL = S.hand10 || [25.5, 26, 26.6, 27.4, 28.2, 28.8, 28.6, 26.6, 22, 11], PW = [9, 13.5, 19, 25.5, 33, 41, 49.5, 58, 67, 76], FI = S.finger ?? 5;
  for (let i = 0; i < 10; i++) { const f = i / 9, zt = (S.zu10 || [25.5, 27.2, 28.9, 30.6, 32.3, 34.0, 35.6, 36.8, 36.6, 24])[i] * FZ; neu(0, i, f, { a: [mi(9, 6, f), mi(-1.9, -3.4, f)], b: [zt, quer(zt, mi(.85, .25, f))], h: .02 + .02 * f }, { p: [mi(HANDG[0] + 1.0, SPITZE[0], f), mi(HANDG[1] + .9, SPITZE[1], Math.pow(f, .85))], w: PW[i], L: PL[i], h: -.035 * i }, i > 9 - FI ? 1.45 : 1.75, { finger: i > 9 - FI ? 1 : 0, weit: i > 9 - FI ? 1.5 : 1.42 }); }
  const NA = 13; for (let i = 0; i < NA; i++) { const f = i / (NA - 1), s = auf(.62, 1, f), zt = mi(21.5, 27.8, auf(0, .62, f)) * FZ - 5.0 * s + .3 * wuerfel(i, 1); neu(i > 9 ? 6 : 1, i, f, { a: [mi(5, 9.5, f), quer(8, mi(-.52, .85, f) + .2 * auf(.7, 1, f))], b: [zt, quer(zt, mi(-.72, 1.1, Math.pow(f, .9)) + .28 * auf(.72, 1, f))], h: .14 + .011 * i }, { p: arm(f), w: mi(9, -6, f), L: (mi(18.6, 18.0, f) - 5.0 * s + .6 * Math.sin(Math.PI * f)) * TF, h: .02 + .03 * i }, i > 9 ? 1.75 : 1.65); }
  for (let i = 0; i < 10; i++) { const f = i / 9; neu(2, i, f, { a: [mi(4.6, 3.4, f), mi(-2.6, -3.7, f)], b: [mi(14.5, 12.8, f) * FZ, mi(-2.7, -3.5, f)], h: .28 }, { p: [mi(HANDG[0] + .3, SPITZE[0] - .4, f), mi(HANDG[1] + .6, SPITZE[1] - .4, f)], w: mi(14, 78, Math.pow(f, 1.1)), L: mi(7.0, 6.6, f) * TF, h: .28 }, 1.05, { art: 1 }); }
  for (let i = 0; i < 3; i++) neu(5, i, i / 2, { a: [3.0, -2.8 - .1 * i], b: [10 - 1.7 * i, -3.3 - .1 * i], h: .34 + .05 * i }, { p: [-2.2, 19.6 + .3 * i], w: 60 + 7 * i, L: 6.2 - 1.1 * i, h: .4 + .06 * i }, .8);
  const reihe = (n, art, z0, z1, bo, L0, Be, vo, ho) => { for (let i = 0; i < n; i++) { const k = art * 17 + i, f = klemm((i + (art % 2) * .5) / (n - .5)), r = arm(f), x = mi(r[0], vorn(r[1]), vo), L1 = L0 * (1 + .08 * wuerfel(k, 2)), zt = (mi(z0, z1, f) + bo * Math.sin(Math.PI * f) + .36 * wuerfel(k, 3) + (art > 3 ? 1.3 * Math.pow(1 - f, 3) : 0)) * FZ, a = mi(-.60, .86, f) + .035 * wuerfel(k, 4); neu(2, i, f, { a: [zt - L1, quer(Math.max(1, zt - L1), a * .98)], b: [zt, quer(Math.max(1, zt), a)], h: .28 + .05 * (art - 2) }, { p: [x, mi(r[1], r[1] * 1.03, vo)], w: mi(10, -6, f) + 3 * wuerfel(k, 5), L: L0 * mi(1, .84, auf(.7, 1, f)) * (1 + .05 * wuerfel(k, 6)) * TF, h: ho + .012 * i }, Be * (1 + .12 * wuerfel(k, 7)), { art, weit: 1.9 - .06 * art }); } };
  reihe(11, 2, 15.4, 20.4, .6, 8.2, .86, .08, .46);
  reihe(9, 3, 12.0, 16.4, .7, 6.0, 1.0, .30, .60);
  reihe(8, 4, 9.4, 12.9, .65, 4.8, 1.02, .46, .66); reihe(8, 5, 7.1, 9.9, .55, 4.2, .98, .585, .61); reihe(8, 6, 5.1, 7.3, .45, 3.7, .92, .71, .56); reihe(8, 7, 3.5, 5.0, .4, 3.2, .87, .835, .51); reihe(8, 8, 2.0, 2.9, .3, 2.8, .82, .96, .46);
  for (let r = 0; r < 5; r++) for (let i = 0; i < 14; i++) { const f = i / 13, a = arm(f), x = mi(a[0], vorn(a[1]), [.05, .28, .48, .68, .88][r]); neu(3, i, f, { a: [mi(5, 9, f), mi(-2.6, 3.4, f)], b: [mi(10, 14, f), mi(-2.6, 3.4, f)], h: .06 }, { p: [x, a[1]], w: mi(10, -6, f), L: [6.6, 5, 4.2, 3.8, 3.1][r] * TF, h: -.24 - .07 * r }, 1.25 - .07 * r, { art: r, unter: 1 }); }
  for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) { const f = i / 9; neu(3, i, f, { a: [mi(5, 4, f), mi(-2.6, -3.5, f)], b: [mi(12, 10, f), -3.1], h: .05 }, { p: [mi(HANDG[0] + .3 - r * .6, SPITZE[0] - .3 - r * .2, f), mi(HANDG[1] + .5, SPITZE[1] - .3, f)], w: mi(14, 78, Math.pow(f, 1.1)), L: mi([6.6, 4.6, 3.0][r], [5.4, 3.7, 2.6][r], f) * TF, h: -.42 - .07 * r }, 1.1, { art: 5 + r, unter: 1 }); }
  /* angelegt schmaler, die helle Flanke bleibt frei; offen kurz und breit: Spannweite stauchen */
  for (const f of F) { if (f.g !== 0 && f.g !== 3) for (const q of [f.z.a, f.z.b]) if (q[1] < 0) q[1] *= FT; const o = f.o; o.L *= f.g === 0 || o.p[1] > 19.8 ? KL : 1.04; o.p = [o.p[0], o.p[1] * KY]; if (f.g === 0) f.B *= 1.18; }
  return F;
})();
const SCHULTER = (() => { const Sc = []; for (let r = 0; r < 7; r++) for (let i = 0; i < 4; i++) { const k = r * 11 + i, f = (i + (r % 2) * .5) / 3.5, zt = [3.1, 5.2, 7.5, 9.9, 12.4, 15.1, 17.8][r] * FZ - f * [.2, .4, .65, 1.0, 1.5, 2.0, 2.4][r] + .45 * wuerfel(k, 11), Le = [4.0, 4.5, 5.0, 5.7, 6.5, 7.3, 8.0][r] * (1 + .06 * wuerfel(k, 12)), a = mi(1.50, .56, f) + .04 * wuerfel(k, 13); Sc.push({ a: [zt - Le, quer(Math.max(0, zt - Le), a + .03)], b: [zt, quer(Math.max(0, zt), a - .02)], h: [.42, .62, .72, .76, .76, .74, .7][r], B: [.9, 1.0, 1.1, 1.18, 1.25, 1.28, 1.25][r] * (1 + .08 * wuerfel(k, 14)), r, i }); }
  /* helles Schulterfeld: eigene dichte Lage kurzer Federn, längliches Feld entlang des Flügels (i ab 10, das Muster färbt es) */
  const SF = S.schulterfeld; if (SF) { const NL = SF.lang || 8, NQ = 5; for (let n = 0; n < NL; n++) for (let q = 0; q < NQ; q++) { const k = n * 13 + q * 5, t = klemm((n + (q % 2) * .5 + .30 * wuerfel(k, 21)) / (NL - .5)), u = mi(SF.von, SF.bis, t), h = SF.halb * Math.pow(Math.max(0, Math.sin(Math.PI * mi(.14, .93, t))), .55), a = mi(SF.mitte[0], SF.mitte[1], t) + (q / (NQ - 1) * 2 - 1) * h * (1 + .16 * wuerfel(k, 22)), Le = (4.3 - .8 * auf(.6, 1, t)) * (1 + .14 * wuerfel(k, 23)), sch = .05 * wuerfel(k, 24); Sc.push({ a: [u - Le * .5, quer(Math.max(0, u - Le * .5), a + .02 - sch)], b: [u + Le * .5, quer(Math.max(0, u + Le * .5), a - .02 + sch)], h: 1.06 + .035 * ((q * 2 + n) % 5) + .06 * t, B: 1.12 * (1 - .3 * auf(.75, 1, t)), r: n, i: 10 + q }); } }
  return Sc; })();
const BUERZEL = (() => { const Sc = [], Y = [[7, 5.6], [10, 5.0], [14, 3.9], [17, 2.9], [21, 1.6], [26, .3]], Z = [[7, 5.4], [12, 4.4], [15, 3.4], [19, 2.6], [26, 2.0]], C = [[7, 0], [16, .3], [26, -1.3]], pt = (u, a) => { const c = tafel(C, u), y = c + (tafel(Y, u) * BR - c) * Math.cos(a), z = tafel(Z, u) * BR * Math.sin(a); return [ACHSE0[0] + AD[0] * u + AN[0] * y, ACHSE0[1] + AD[1] * u + AN[1] * y, z]; }; [[15, 23.5, 5], [12, 20, 5], [9.4, 16, 4]].forEach(([u0, u1, n], r) => { for (let i = 0; i < n; i++) { const a = ((i + .5) / n * 2 - 1) * 1.05, e = u1 - 1.4 * a * a + .3 * wuerfel(i, r + 20); Sc.push({ P: [pt(u0, a), pt((u0 + e) / 2, a * .97), pt(e, a * .9)], w: [[.4, 1, 1], [0, .4, .9], [0, 0, .35]][r], a, r, i, B: 1.4 }); } }); return Sc; })();
/* Stützschwanz: die mittleren Federn am längsten, steif und spitz, dachförmig geschichtet, die Spitze liegt am Stamm auf */
const SL = S.schwanz || 18.2, SCHWANZ = { richtung: [...SR, 0], oben: [SR[1], -SR[0], 0], federn: [...Array(12)].map((_, i) => { const s = i % 2 ? 1 : -1, k = Math.floor(i / 2), f = (k + .5) / 6; return { s, k, w: [s * f * 3.8, s * f * (S.faecher || 34)], z: s * f * 1.4, dach: [s * f * .8, s * f * .15], hoch: [.6 - k * .22 - (s > 0 ? .05 : 0), .5 - k * .09 - (s > 0 ? .04 : 0)], L: SL - (S.stufe ?? .27) * k * k, B: S.schwanzbreit || 1.25, bi: .012, zz: (i * .37 + .2) % 1, sw: -.012 }; }) };

/* ==================== 6. Beine, Rumpfform im Flug, Verhalten ==================== */
const bf = S.fuss || 1, drei = S.zehen === 3;
/* Kletterfuß: zwei Zehen nach oben, die äußere (4.) zur Seite und nach unten, die kleine erste nach innen unten. Winkel nach außen gezählt */
const BEIN = { farbe: S.beinfarbe || [104, 100, 92], kralle: S.krallenfarbe || [44, 42, 42], knie: .50 * bf, lauf: [.50 * bf, .08, .12], sohle: .36, spiegel: 1,
  zehen: [[-.32, 2.5 * bf], [.34, 3.0 * bf], [drei ? 2.4 : 1.65, 3.1 * bf]], zehR: [.44 * bf, .29 * bf, .08], hinten: drei ? [0, 1.2 * bf] : [1.6 * bf, 1.3 * bf, -2.45], krallen: [1.6 * bf, 1.75 * bf, 1.6 * bf], krallR: [.27 * bf, .015],
  /* Schenkelfedern hängen über den oberen Lauf */ befiedert: { bis: .52, reihen: 7, rund: 15, L: 2.2, B: .25, dick: .66, hebt: .05, streu: .4, farbe: S.hose({ p: [2, 3, 3], u: 3, v: 0, z: .5, r: .5, t: .5, zz: () => .5, x: -20, y: 0, q: 3, l: [0, 0, 0] }).c.map(x => (x / 255) ** 2.2 * .86) } };
const FORM = { schmal: [[.92, .92, .9], [.86, .84, .86], [.82, .76, .82], [.80, .70, .80], [.80, .70, .82], [.82, .74, .84], [.86, .80, .86], [.94, .92, .90], [1, 1, .97]], beuge: [0, 0, 0, 0, .05, .10, .15, .15, 0], knieFlug: [3.0, .6, .42], laufFlug: .35, schulterfest: 1 };
const vhm = (a, b) => { const r = { ...a }; for (const n in b) r[n] = b[n] && typeof b[n] === "object" && !Array.isArray(b[n]) ? vhm(a[n] || {}, b[n]) : b[n]; return r; };
const VH = vhm({
  schlag: 6.5, schlagAbflug: 7.5, schlagRuettel: 7, bremsschlag: 7, nick: -.20, V: 900, V2: 850, R: 1300, ruettel: { anteil: 0 },
  flug: { hub: [.10, .10, .26], amp: [.50, .70, .40], hand: .08, dreh: [.02, .20], pfeil: [.06, .10], last: [.12, .08], faecher: [.30, .22, .9], bob: 1.2, kopf: [1.0, -.9, -KW - .02] },
  flugfuss: [[-7.4, -1.7, 1.5], [6.6, -6.4, 2.5]], beinMax: 9,
/* am Stamm: kd wendet um die Längsachse (0 zum Stamm, 1.57 zur Seite, über 2 auf den Rücken), kn unter 0 führt den Schnabel zum Schwanz hin */
  putz: { brust: { kd: .55, kn: -1.0, kr: 0, hv: -.6, hh: .9, hs: .2, plust: .28, nick: 0 }, schulter: { kd: 1.95, kn: -1.35, kr: 0, hv: -1.2, hh: 1.4, hs: .8, plust: .15, nick: 0 }, ruecken: { kd: 2.45, kn: -1.5, kr: 0, hv: -1.6, hh: 2.0, hs: .4, plust: .2, nick: 0 }, fluegel: { kd: 1.0, kn: -1.2, kr: 0, hv: -1.6, hh: .5, hs: 1.4, plust: .15, nick: 0 } },
  rufen: { offen: .34, takt: .85, laut: .20, n: 3, kehle: .25, kn: .16, wirbel: .7, schlaege: 13 }, wellen: { takt: 1.4, zu: [.52, .64, .86, .98], hoch: 3.4, nick: .10 },
  satz: "specht"
}, S.vh || {});
const FF = VH.flugfuss[0], HU = SK.HUEFTE, FLUG = { flug: 1, nick: VH.nick, schlank: 1, fl: 1, fr: 1, al: .12, ar: .12, hl: .10, hr: .10, pl: .06, pr: .06, last: .08, faecher: .35, kn: VH.flug.kopf[2], hv: VH.flug.kopf[0], hh: VH.flug.kopf[1], fuss: [1, -1].map(q => [HU[0] + FF[0], HU[1] + FF[1], FF[2] * q, 0, .8, 2.6]), bodenlos: true };
const WT = S.spann || 43, MY = 9, FLUGBILDER = { unten: [90, -78, [-3, MY, 0], WT * .98, FLUG], oben: [90, 78, [-3, MY, 0], WT * .98, FLUG], flug: [35, -16, [-3, MY, 0], WT * .98, FLUG], flugs: [0, 4, [-1, MY, 0], 29, FLUG], flugv: [90, 2, [0, MY + 2, 0], WT * .9, FLUG], foben: [85, 50, [2, MY, 0], 26, FLUG], bogen: [0, 4, [-1, MY, 0], 29, { ...FLUG, fl: 0, fr: 0, faecher: .1 }] };
const KV = W([8.0, 32.6, 0]), SV = [-3, 10, 0];
const SE = SK.SCHWANZ, hinten = SE[0] + SR[0] * SL - .6, oben = Math.max(20.2, KM[1] + 5.2 * KK), vorne = Math.max(KM[0] + 4.2 * KK, TIP[0]) + .5;
return {
  saat: 20261231 + (S.saat || 0),
  app: { bau: "specht", box: [[hinten, vorne], [-.8, oben]], mitte: [0, 9.5, 0], stand: [SK.FUSS[0], 0, SK.FUSS[2]], spann: WT, schwanz: SL, wesen: { klettern: 1, gleiten: 0, schlag: VH.schlag, gewichte: { bein: 0, haengen: 0, lockern: 0, peilen: 0, suchen: 0, schwanz: 0, fliegen: 0, ...S.gewichte } } },
  K, auge, schnabel, kahl, GF: { laenge, abstand, strich, farbe, reihen },
  haut: { h: .34, tief: p => -.14 - .4 * auf(6, 9, p[0]) * auf(.3, 1.6, kopf(p)) },
  mund: { yMin: 29.2, innen: (x, y, z) => { const l = L([x, y, z]), t = tvon(l[0]); return l[0] >= 9.75 + X0 && l[1] < first(t) - .1 && l[1] > kinn(t) + .1 && Math.abs(l[2]) < halb(t); }, kehlAb: 7 + X0 },
  fl: { ACHSE0, AD, AN, HM, HH, HB, FEDERN, SCHULTER, BUERZEL, p: { schulter: [2.6, 2.4, 4.0 * BR], hand: [HANDG[0], HANDG[1] * KY], knick: [17 * KY, 20 * KY], hd: 19.3 * KY, wink: [12 * KY, 25 * KY], wende: [10 * KY, 22 * KY], twist: 26 * KY, ...S.flp } },
  sw: SCHWANZ, bein: BEIN, form: FORM, vh: VH, haken: {},
  schatten: { r: [32, 52], mitte: [[-1, 9], [0, 10]] }, kopfExtra: {},
  ansichten: { ...FLUGBILDER, seite: [0, 3, SV, 27, {}], links: [180, 3, SV, 27, {}], schraeg: [38, 6, SV, 27, {}], vorn: [90, 4, [0, 9, 0], 27, {}], hinten: [-90, 6, SV, 27, {}], schulter: [-45, 6, SV, 27, {}], brust: [40, 3, [8, 8, 0], 12, {}], beine: [15, 5, [4, 3, 0], 8, {}], beinevorn: [65, 5, [4, 3, 0], 8, {}], steiss: [35, 0, [-9, 4, 0], 9, {}], ruecken: [-60, 25, SV, 27, {}],
    kopf: [0, 2, [KV[0], KV[1], 0], 8, {}], kopf3: [40, 3, [KV[0], KV[1], 0], 8, {}], kopfv: [82, 2, [KV[0], KV[1], 0], 8, {}], kopfh: [-70, 10, [KV[0], KV[1], 0], 9, {}], kopfo: [30, 45, [KV[0], KV[1], 0], 9, {}], kinn: [75, -40, [KV[0], KV[1], 0], 8, {}], offen: [30, 3, [KV[0], KV[1], 0], 8, { schnabel: .5, kehle: .3 }],
    seitlich: [-20, 3, [KV[0], KV[1], 0], 9, { kw: -.9 }], augnah: [12, 3, W([EX, EY, 0]), 1.9, {}],
    fkopfs: [0, 0, [16, 12, 0], 10, FLUG], fkopfo: [70, 40, [16, 12, 0], 10, FLUG], fkopfu: [80, -25, [16, 12, 0], 10, FLUG], ...S.ansichten }
};
};

/* ==================== Zeichnung schwarzweißer Spechte ====================
   spechte.bunt(o) → { kopffarbe, ruecken, unten, hose, steiss, buerzel, borste } für S. Orte x, y vom Auge aus im Kopfmaß. o, Grundwerte wie beim Buntspecht:
     schwarz, hell (Wange, Halsfleck), bauch, kehle, stirn (Farbpaare [a, b], RGB), rot (Paar für den Steiß), rotab (2.3: so weit reicht das Rot auf der Achse u nach vorn), rotweich (.12 Breite des Übergangs)
     scheitel ({x, y, q, z}) → RGB oder nichts (dann schwarz), nacken: Paar oder nichts (roter Nackenfleck, Höhe nackenhoch [-1.75, 1.15]), stirnab (2.0: ab da nach vorn helle Stirn)
     scheitelrand (.72, Höhe der Grenze Wange zu Scheitel), bart (1, Breite des Bartstreifs, 0 keiner), bartvorn (2.9, sein vorderes Ende, kleiner = erreicht den Schnabel nicht), bartnacken (1: bis zum schwarzen Nacken, 0: endet frei),
     brustband (1: Ast vom Bartstreif zur Brustseite), striche (0 bis 1 dunkle Strichel auf Flanke und Brust), rueckenmitte (nichts oder ({u, q, z, p}) → RGB: helle Haut unter den Schulterfedern, die Schulterfedern selbst färbt muster({ ruecken })) */
const klar = (c, extra) => ({ c, typ: 0, randb: 0, franse: .3, breit: .42, heb: .08, kehle: 0, ...extra });
spechte.bunt = (o = {}) => {
  const P = { schwarz: [[17, 17, 20], [31, 31, 36]], hell: [[216, 203, 180], [236, 227, 208]], bauch: [[198, 176, 142], [220, 202, 172]], kehle: [[206, 184, 150], [224, 206, 176]], stirn: [[172, 104, 60], [208, 156, 104]], rot: [[186, 24, 22], [214, 44, 34]], nacken: null, nackenhoch: [-1.75, 1.15], rotab: 2.3, rotweich: .12, stirnab: 2.0, scheitelrand: .72, bart: 1, bartvorn: 2.9, bartnacken: 1, brustband: 1, striche: 0, ...o };
  const paar = (p, z) => V.mi(p[0], p[1], z), S = z => paar(P.schwarz, z * .8);
  /* Abstand zu einem Streifen mit wechselnder Breite [x, y, halbe Breite], unter 0 liegt darin */
  const band = (B, x, y) => { let d = 9; for (let i = 1; i < B.length; i++) { const a = B[i - 1], b = B[i], ux = b[0] - a[0], uy = b[1] - a[1], t = klemm(((x - a[0]) * ux + (y - a[1]) * uy) / (ux * ux + uy * uy)); d = Math.min(d, Math.hypot(x - a[0] - ux * t, y - a[1] - uy * t) - mi(a[2], b[2], t)); } return d; };
  const BART = [[P.bartvorn, -1.5, .38], [1.0, -2.75, .55], [-1.2, -3.45, .72], [-3.2, -3.65, .85], ...(P.bartnacken ? [[-5.6, -3.2, .95]] : [])].map(a => [a[0], a[1], a[2] * P.bart]), AST = [[-2.6, -4.2, .9], [-2.4, -6.0, 1.0], [-1.6, -7.6, .9]];
  const kopf = Q => { const { x, y, q, z, r, v } = Q, glatt = { franse: .12, breit: .46, heb: .03 };
    if (P.bart && q > .7 && band(BART, x, y) < (r - .5) * .12) return klar(S(z), glatt);
    if (P.brustband && q > 2.0 && band(AST, x, y) < 0) return klar(S(z), glatt);
    if (x > P.stirnab + .25 * y && y > -.2) return klar(paar(P.stirn, z), glatt);
    const rand = P.scheitelrand - .10 * Math.max(0, -x - 3);
    if (P.nacken && x < -4.55 - .28 * (y - .6) && y < P.nackenhoch[1] && y > P.nackenhoch[0]) return klar(paar(P.nacken, z), { ...glatt, heb: .08 });
    if (y > rand || x < -5.1 && q < 2.6) { const c = P.scheitel && P.scheitel(Q); return klar(c || S(z), { ...glatt, rand: V.m(S(z), 1.7), randb: c ? 0 : .06 }); }
    if (y > -3.4 && x < P.stirnab + .5) return klar(paar(P.hell, z), { ...glatt, franse: .3, kehle: .3 });
    if (x < -3.4) return klar(paar(P.hell, z), glatt);
    return klar(paar(P.kehle, z), { kehle: 1, franse: .5 }); };
  const unten = Q => { const { x, y, u, v, z, zz, r, q } = Q;
    if (u > 5.6) { if (v > .7 && q < 1.8) return klar(S(z)); const k = kopf(Q); if (y > -5.6 || band(AST, x, y) < 0 || band(BART, x, y) < 0) return k; }
    if (u > 4.2 && v > .34 + .1 * (u - 4.2)) return klar(S(z));
    const g = u + (r - .5) * P.rotweich * 6; if (g < P.rotab && v < .5) return klar(paar(P.rot, z), { franse: 1, breit: .26, heb: .12 });
    const strich = P.striche && v > -.75 && zz() < P.striche; return klar(V.mi(paar(P.bauch, z), paar(P.kehle, z), auf(4, 6, u)), { franse: 1, breit: .27, heb: .14, kehle: auf(5.6, 6.6, u), ...(strich ? { typ: 1, mc: [52, 44, 40], w: 1.3 } : {}) }); };
  return { kopffarbe: kopf, unten,
    ruecken: Q => { const c = P.rueckenmitte && P.rueckenmitte(Q); return klar(c || S(Q.z), { rand: [44, 45, 52], randb: c ? 0 : .08, franse: .4, breit: .44, heb: .1 }); },
    hose: Q => klar(paar(P.bauch, Q.z), { franse: 1, breit: .26, heb: .15 }), steiss: Q => klar(paar(P.rot, Q.z), { franse: .7, breit: .36, heb: .06 }), buerzel: Q => klar(S(Q.z)), borste: ({ z }) => klar(paar(P.stirn, z), { franse: .8, breit: .15, heb: .04 }) };
};
/* ==================== Flügel- und Schwanzmuster (GLSL) ====================
   spechte.muster(o): weiße Flecken in Querreihen auf schwarzen Schwingen. o, Farben linear (0 bis 1):
     schwarz, glanz, hell, reihen (Flecken je Handschwinge 7), armreihen (5.2), fleck (.32 Höhe eines Flecks im Abstand der Reihen), unten (Grundton der Unterseite), decken (0 bis 1: helle Tropfen auf den Flügeldecken, Kleinspecht, Dreizehenspecht),
     feld (Farbe des Schulterfelds), feldab (2.5: ab dieser inneren Decke im offenen Flügel hell, 99 = kein Feld), schwanzab (2.5: ab dieser Feder nach außen weiß mit Bändern), schwanzhell, schwanzband (Bänder je Feder 7), buerzel,
     ruecken { farbe, bis (1.5: Schulterfedern 0 bis 3 von der Mitte nach außen), leiter (true: Querbänder wie beim Kleinspecht, sonst ganz hell wie beim Dreizehenspecht), buerzel (true: auch der Bürzel) } */
const f3 = a => `vec3(${a.map(x => +x.toFixed(4)).map(x => Number.isInteger(x) ? x + "." : x).join(",")})`, f1 = x => Number.isInteger(+x) ? (+x) + "." : String(+(+x).toFixed(4));
spechte.muster = (o = {}) => {
  const P = { schwarz: [.0075, .0075, .0095], glanz: [.016, .017, .022], hell: [.80, .78, .72], unten: [.085, .080, .078], reihen: 7, armreihen: 5.2, fleck: .32, decken: 0, feld: [.84, .82, .76], feldab: 2.5, schwanzab: 2.5, schwanzhell: [.74, .68, .58], schwanzband: 7, buerzel: [.0085, .0085, .011], ...o };
  return {
    konst: `const vec3 SW=${f3(P.schwarz)},GL=${f3(P.glanz)},HE=${f3(P.hell)},UN=${f3(P.unten)};
    /* Fleckenreihe: n Reihen, b Höhe im Abstand, Fleck endet vor Schaft und Rand */
    float fleck(float y,float x,float n,float b,float von,float bis){float s=y*n,k=abs(fract(s)-.5),w=fwidth(s)+.05;float a=smoothstep(b*.5+w,b*.5-w,k)*step(von*n,floor(s)+.5)*step(floor(s)+.5,bis*n);float ax=abs(x),wx=fwidth(ax)+.03;return a*smoothstep(.10-wx,.10+wx,ax);}`,
    muster: `
  if(g<.5){c=mix(SW,GL,.5*hs(vec2(z,2.)));float n=${f1(P.reihen)},a=fleck(y+.02*i,x,n,${f1(P.fleck)}+.14*(1.-falt),.16,.99),rand=x>0.?smoothstep(.12+.18*falt,.24+.18*falt,ax):smoothstep(.22,.34,ax)*(1.-smoothstep(.70,.82,ax));a*=rand;if(un){c=mix(UN,UN*.55,smoothstep(.3,1.,y));c=mix(c,HE*.85,a*step(x,0.)+a*.7*step(0.,x));}else c=mix(c,HE,a);c=mix(c,HE,smoothstep(.972,.985,y)*.6*step(i,6.5));}
  else if(g<1.5||g>5.5){c=mix(SW,GL,.6*hs(vec2(z,2.)));float n=${f1(P.armreihen)},a=fleck(y+.012*mod(i,2.),x,n,${f1(P.fleck)}+.12*(1.-falt),.12,.95);a*=smoothstep(.12+.18*falt,.24+.18*falt,ax)*(1.-smoothstep(.80,.92,r)*step(x,0.));if(g>5.5)a*=step(x,0.);if(un){c=mix(UN,UN*.6,smoothstep(.3,1.,y));c=mix(c,HE*.85,a);}else c=mix(c,HE,a);}
  else if(g<2.5){
    if(ar>4.5&&ar<5.5&&i>9.5){/* Schulterfeld: ausgefranste Ränder, jede Feder für sich schattiert */float fz=hs(vec2(floor(ba*.8),z*57.));if(ax>pr*(1.-.42*fz*smoothstep(.25,.8,y)))discard;c=${f3(P.feld)}*(.84+.18*hs(vec2(z,4.)))*mix(.80,1.04,smoothstep(.15,.6,y))*mix(1.,.86,smoothstep(.55,.95,r));}
    ${P.ruecken ? `else if(ar>4.5&&ar<5.5&&i<${f1(P.ruecken.bis ?? 1.5)}||ar>3.5&&ar<4.5&&falt<.5&&vL>5.5&&${P.ruecken.buerzel ? "true" : "false"})c=mix(SW,${f3(P.ruecken.farbe || P.hell)}*(.92+.12*hs(vec2(z,4.))),${P.ruecken.leiter ? "smoothstep(.60,.66,y)*(1.-smoothstep(.84,.90,y))" : "smoothstep(.05,.3,y)"});/* heller Rücken: ganzes Feld oder Leiter */` : ""}
    else if(ar>3.5&&ar<4.5&&falt<.5&&vL>5.5)c=${f3(P.buerzel)};
    else if(falt>.02&&!un&&ar>3.5&&ar<7.6+hs(vec2(z,6.))&&i>${f1(P.feldab)}+.3*(ar-4.))c=mix(SW,${f3(P.feld)}*(.94+.10*hs(vec2(z,4.))),smoothstep(.1,.45,falt));/* offen liegt das helle Schulterfeld auf den inneren Decken */
    else{c=mix(SW*1.05,GL,(.2+.6*hs(vec2(z,3.)))*(1.-r));c=mix(c,GL*1.7,smoothstep(.80,.96,kr)*.35);${P.decken ? `if(ar>1.5&&!(ar>4.5&&ar<5.5)){float t=smoothstep(.55,.35,length(vec2(x*1.5,(y-.80)/.17)));c=mix(c,HE,t*${f1(P.decken)});}` : ""}}}
  else if(g<3.5){c=mix(HE*.62,HE*.8,hs(vec2(z,5.)));if(ar>4.5)c=mix(c,UN,.6);}
  else if(g<4.5){c=mix(SW*1.2,GL,.35*hs(vec2(z,2.)));if(un)c=c*1.6+.01;float a=step(${f1(P.schwanzab)},i);float s=y*${f1(P.schwanzband)}+.3*x,k=abs(fract(s)-.5),w=fwidth(s)+.05;float d=smoothstep(.20+w,.20-w,k)*step(.12,y);float hell=a*smoothstep(.86-.09*i,.90-.09*i,y);c=mix(c,mix(${f3(P.schwanzhell)},SW*1.6,d),hell);}
  else if(g<5.5)c=mix(SW,GL,.5*(1.-r));
`,
    schaft: [.05, .045, .04], bauch: [.55, .45, .32], lid: [[.20, .17, .14], [.38, .34, .29]], glanz: [.95, 1.0, 1.15], hornglanz: .5,
    rund: [.26, .30, .42, .45, .20, .40], kerbe: [.70, .66, .52, .70, .84], spitz: [.62, .22], atem: [0, 12], ...o.glsl };
};
module.exports = spechte;

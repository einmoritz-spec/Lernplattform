/* Gemeinsames der kleinen Singvögel (Meisen, Goldhähnchen, Kletterer, Finken, Ammern, Sperlinge), keine eigene Art. Abgeleitet aus _kraehen.js, aber kugeliger:
   großer Kopf, kurzer Schnabel, tiefer weicher Bauch, dünne Beine, weiche längere Federn. Alle Maße S mit Grundwert, am Foto messen (Vogel = 54 Einheiten lang).
   Körper   achse (8 Punkte [x, y, oben, unten, seitlich], Schwanzansatz bis Nacken: das ist der Umriss), breit (1, Faktor darauf), sk (einzelne Gelenke), schwanzrichtung
            aufrecht (0 Grad, richtet alles zusammen auf oder legt es flacher: damit die Haltung einstellen)
   Kopf     kopf (1.4 Größe, Krähe 1), kopfmitte ([11.5, 26]), kopfbreit, kopfhoch (1, Scheitel höher), auge (.95 Halbmesser in Einheiten), augenort (Kopfmaß), iris, pupille, ring, ringaussen, ringbreit, augeextra
   Schnabel schnabelform { lang, hoch, tief, dick, first, kinn, haken } im Kopfmaß, etwa die vordersten zwei Drittel sind sichtbar; horn, spitz oder schnabelfarbe(t, hoch, oben) → RGB, lippe, rachen, zunge, borsten (Länge, 0 keine)
            kopfzone ([27.4, 28.4] Höhe), kopfweit ([4.5, 2.5] Abstand vom Schädel): so weit gilt kopffarbe. Reicht ein Kragen über eine volle Kehle, größer
            kehle (0; 1 = Kinn und Kehle gehen voll und gerade in die Brust über, gehört fest zum Kopf; nicht über die Achse auffüllen, sonst reißt es bei offenem Schnabel und im Flug)
            winkel (9.15 Mundwinkel im Kopfmaß; kleiner = weiter unter das Auge. Bei Singvögeln verdecken Federn den Spalt, sonst wirkt er wie ein Draht)
   Federn   feder (1.35 Länge des Kleingefieders), kopffeder (1 Länge am Kopf), dicht (1, größer = lockerer, weniger Federn)
   Flügel   bug (Lage), flrichtung, flbreit (Hülle, etwa Rumpfbreite / 5.8), flhoch, flz (.84 Länge angelegt), hand, hand10 / zu10, finger (0), tief, spann
   Schwanz  schwanz (Länge), schwanzbreit, stufe (.0, minus = Kerbe), faecher, sdeck (Länge der Unterschwanzdecken)
   Beine    fuss (1 Zehen), lauf (.33 Dicke), beinfarbe       Verhalten vh (Satz „singvogel“), gewichte, gleiten, klettern
   Farben   kopffarbe({x, y, z, r, l, q}) x nach vorn, y nach oben vom Auge aus im Kopfmaß, q Abstand von der Mitte; ruecken({p, u, v, z, r, zz}), unten({p, u, v, z, r, zz, h, mitte, L}), hose, steiss, buerzel, borste: je { c, rand, randb, typ, mc, w, franse, breit, heb, kehle }
     u Lage auf der Achse: 0 Schwanzansatz, 3 bis 5 Brust und Rücken, 6 bis 8 Hals. v 1 Rücken bis -1 Bauch. haube: so viel höher wird das Sammlungsbild
   Kopfmaß: Kopfmitte bei 6,2 / 33,4, Mundspalt bei y 32, W(lokal) = Welt, L(Welt) = lokal. */
"use strict";
const { klemm, mi, auf, V, kurve, tafel: linear, rausch } = require("../rechnen.js"), B = require("../bau.js"), { kugel, kegel, weich, wuerfel } = B;
require("../../../js/greif3d.js");
/* Der Zeichner macht Farben heller und satter. ton gleicht das aus: In den Art-Dateien stehen Farben, wie man sie am Foto (im weichen Licht) abliest */
const SATT = .80, HELL = .92, ton = c => { const g = .3 * c[0] + .59 * c[1] + .11 * c[2]; return c.map(x => klemm((g + (x - g) * SATT) * HELL, 0, 255)); }, tonF = f => ({ ...f, c: ton(f.c), ...(f.rand ? { rand: ton(f.rand) } : {}), ...(f.mc ? { mc: ton(f.mc) } : {}) });
module.exports = (S0, kleid) => {
let S = { ...S0 }; for (const n of ["kopffarbe", "ruecken", "unten", "hose", "steiss", "buerzel", "borste"]) S[n] = o => tonF(S0[n](o));
/* aufrecht: den ganzen Vogel um so viele Grad um die Hüfte aufrichten (minus = flacher), Umriss, Kopfort, Flügel und Schwanz gehen mit */
if (S.aufrecht) { const w = S.aufrecht * Math.PI / 180, c = Math.cos(w), s = Math.sin(w), H = S.sk?.HUEFTE || [.4, 13.0], ri = a => [a[0] * c - a[1] * s, a[0] * s + a[1] * c], um = a => { const q = ri([a[0] - H[0], a[1] - H[1]]); return [q[0] + H[0], q[1] + H[1], ...a.slice(2)]; };
  S = { ...S, achse: S.achse.map(um), kopfmitte: um(S.kopfmitte), bug: um(S.bug || [6.6, 20.0]), flrichtung: ri(S.flrichtung || [-.906, -.423]), schwanzrichtung: ri(S.schwanzrichtung || [-.91, -.41]) }; }
const BR = S.breit || 1, FB = S.flbreit || 1.4, KK = S.kopf || 1.4, KM = S.kopfmitte || [11.5, 26], KH = S.kopfhoch || 1, KB = S.kopfbreit || 1;
const W = l => [KM[0] + KK * (l[0] - 6.2), KM[1] + KK * (l[1] - 33.4), KK * l[2]], L = p => [6.2 + (p[0] - KM[0]) / KK, 33.4 + (p[1] - KM[1]) / KK, p[2] / KK];

/* ==================== 1. Körper ==================== */
const SR = S.schwanzrichtung || [-.91, -.41];
/* S.achse: neun Punkte [x, y, oben, unten, seitlich] vom Schwanzansatz zum Hinterkopf, der letzte folgt dem Kopf */
const ACHSE = [...(S.achse || [[-10.5, 11.8, 1.8, 2.2, 2.2], [-8.0, 12.8, 3.8, 4.4, 4.1], [-5.0, 14.0, 5.8, 6.6, 6.1], [-1.5, 15.4, 7.2, 8.0, 7.5], [2.0, 17.2, 7.8, 8.6, 8.1], [5.0, 19.2, 7.5, 8.2, 7.8], [7.6, 21.4, 6.6, 7.0, 6.8], [9.5, 23.6, 5.6, 5.8, 5.7]]), [KM[0] - .7, KM[1] - 1.0, 3.0 * KK, 3.0 * KK, 3.1 * KK]].map((a, i) => [a[0], a[1], a[2] * mi(1, BR, i < 8 ? 1 : 0), a[3] * mi(1, BR, i < 8 ? 1 : 0), a[4] * mi(1, BR, i < 8 ? 1 : 0)]);
const SK = { HUEFTE: [.4, 13.0], KNIE: [2.2, 9.6, 3.6], FERSE: [-2.0, 6.4, 3.0], FUSS: [1.2, .5, 3.0], HALS_A: [ACHSE[5][0], ACHSE[5][1]], HALS_TA: [.62, .78], HALS_H: [KM[0] - .9, KM[1] - 1.4], HALS_TH: [.55, .83], SCHWANZ: [ACHSE[0][0] + .6, ACHSE[0][1] + .2], KIEFER: W([6.7, 32.1, 0]).slice(0, 2), SCHNABEL: W([15, 31.6, 0]).slice(0, 2), ACHSE: ACHSE.map(a => a.slice(0, 2)), ...S.sk };
const { lage, rumpf } = B.achse(ACHSE);
/* Schnabel im Kopfmaß als Formel, t 0 am Ansatz (unter den Federn) bis 1 an der Spitze. lang, hoch (Ober-), tief (Unterschnabel), dick (halbe Breite), first (groß: lange gerade, dann rund gebogen), haken (Spitze senkt sich) */
const SB = { x: 9.0, lang: 3.4, hoch: .9, tief: .7, dick: .8, first: 2.2, kinn: 1.35, haken: .3, ...S.schnabelform };
const SX = t => SB.x + SB.lang * t, tvon = x => klemm((x - SB.x) / SB.lang), kante = t => 32.0 - .2 * t - SB.haken * t ** 3, first = t => kante(t) + SB.hoch * Math.pow(1 - t ** SB.first, .8), kinn = t => { const q = Math.min(1, t / .97); return kante(t) - .015 - SB.tief * Math.pow(1 - q ** SB.kinn, .9); }, halb = t => SB.dick * Math.pow(1 - t ** 1.35, .85) + .02;
/* unter dem Auge zum Schnabel hin schmal (Kopfmaß) */
const schmal = l => [l[0], l[1], l[2] * (1 + .75 * auf(7.0, 9.0, l[0]) * auf(33.0, 31.9, l[1]) * auf(27.4, 30.6, l[1]))];
/* Kopf: runder Schädel, flache Stirn, dicker Schnabelansatz */
function kopf0(p0) { const p = [p0[0], p0[1] > 33.4 ? 33.4 + (p0[1] - 33.4) / KH : p0[1], p0[2]], q = [p[0], p[1], Math.abs(p[2])], b = KB;
  let d = kugel(p, [5.95, 33.45, 0], [3.6, 3.1, 3.5 * b], -.04); d = weich(d, kugel(p, [6.0, 32.0, 0], [3.3, 2.85, 3.55 * b], -.1), 1.2); d = weich(d, kugel(p, [7.8, 32.75, 0], [2.05, 2.0, 2.0 * b], -.3), 1.2); if (S.kehle) d = weich(d, kugel(p, [6.6, 30.7, 0], [2.9 * S.kehle, 2.6, 2.9 * b], 0), 1.2);
  d = weich(d, kegel(p, [8.2, 32.65, 0], [9.9, 32.35, 0], 1.55, 1.0 * SB.dick)[0], .9);
  d = -weich(-d, kugel(q, [8.35, 33.3, 3.6 * b], [1.5, .8, 1.15], 0), .7); return d; }
const kopf = p => KK * kopf0(schmal(L(p)));
const kopfW = p => { const l = schmal(L(p)); return KK * kopf0(l); };
const bein = (p, s) => kegel(p, [SK.KNIE[0] - .9, SK.KNIE[1] + .5, SK.KNIE[2] * s * .92 * BR], [SK.FERSE[0] + .25, SK.FERSE[1] + .7, SK.FERSE[2] * s], S.schenkel || 2.3, .6);
const genau = p => { let d = rumpf(p); if (p[1] > KM[1] - 6.5) d = weich(d, kopf(p), 1.4); if (p[1] < SK.KNIE[1] + 4) for (const s of [1, -1]) d = weich(d, bein(p, s)[0], 1.3); return d; };
const KISTE = [[ACHSE[0][0] - 3, W([10.4, 0, 0])[0] + 1], [3, W([0, 37.5 + 3 * (KH - 1), 0])[1]], [-12, 12]], { feld, normal } = B.feld(genau, KISTE);
const bogen = B.bogen(SK);
/* Mundspalt im Kopfmaß: vom Zahn am Schnabel zum Winkel unter dem vorderen Augenrand */
const WK = S.winkel || 9.15, SPALT = [...[.35, .3, .25, .2, .15, .1, .05, 0].map(t => [SX(t), kante(t)]), [WK, 31.93], [WK - 1.55, 31.72]];
const spaltL = x => { if (x >= SPALT[0][0]) return SPALT[0][1]; for (let i = 1; i < SPALT.length; i++) if (x >= SPALT[i][0]) { const a = SPALT[i], b = SPALT[i - 1]; return mi(a[1], b[1], (x - a[0]) / (b[0] - a[0])); } return SPALT[SPALT.length - 1][1]; };
const WINKEL = W([WK, 0, 0])[0], spalt = x => W([0, spaltL(6.2 + (x - KM[0]) / KK), 0])[1];
const WEICH = .8, kiefer = (x, unten, dy = 0) => { const g = auf(6.9, WK, x), t = klemm((x - WK) / WEICH), r = .5 * Math.sqrt(1 - (1 - t) ** 2), n = auf(1.0, 0, dy); return unten ? g * mi(1, .5 + r, n) : g * (.5 - r) * n; };
function knochen(p, seite) {
  if (p[1] < SK.KNIE[1] + 2.4 && p[0] > -6) { const s = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, s); if (d < .4 && (t > .25 || rumpf(p) > .2)) return [0, s > 0 ? 8 : 9, auf(.05, .6, t)]; }
  if (p[1] < SK.HALS_A[1] - 3 || p[0] < -3) return p[0] < SK.SCHWANZ[0] + 1 ? [0, 10, auf(SK.SCHWANZ[0] + 1, SK.SCHWANZ[0] - 1, p[0])] : [0, 0, 0];
  let b = 0, d = 1e9; for (let i = -12; i <= 60; i++) { const t = i / 48, c = t < 0 ? V.p([...SK.HALS_A, 0], [...SK.HALS_TA, 0], t * 6) : t > 1 ? V.p([...SK.HALS_H, 0], [...SK.HALS_TH, 0], (t - 1) * 5) : bogen(t), e = Math.hypot(p[0] - c[0], p[1] - c[1]); if (e < d) { d = e; b = t; } }
  const l = L(p), starr = auf(...(S.starr || [4, 1.6]), kopf(p)) * auf(25.6, 30.6, l[1] + .7 * (l[0] - 6)); b = Math.max(klemm(b) * .92, starr); const k = klemm(b) * 6, i = Math.min(5, Math.floor(k));
  if (k > 5.9 && l[0] > 6.6) { const dy = l[1] - spaltL(l[0]), u = seite === undefined ? dy < 0 : seite < 0; return [6, 7, kiefer(l[0], u, Math.abs(dy)) * auf(5.9, 6, k) * auf(28.8, 30.5, l[1] + .4 * (l[0] - 8))]; }
  return [i, i + 1, k - i];
}
const K = { SK, WINKEL, spalt, kiefer, feld, normal, rumpf, kopf, bein, lage, knochen, bogen, KISTE };

/* ==================== 2. Kopf: Auge, Schnabel, Mund, Lidring (alles im Kopfmaß, gitter setzt um) ==================== */
const HORN = S.horn || [36, 37, 42], SPITZ = S.spitz || [24, 24, 28], LIPPE = S.lippe || [48, 38, 38];
function auge(feld, normal) { const [x, y] = W([...(S.augenort || [8.05, 33.35]), 0]); let z = 9; while (feld([x, y, z]) > 0 && z > 0) z -= .01; const n = normal([x, y, z]), N = V.e([n[0] * .62 + .36, n[1] * .35 - .02, n[2]]), r = S.auge || .95; return { ort: [x, y, z + .12], n: N, m: V.p([x, y, z + .12], N, -.80 * r), r, iris: S.iris || [62, 38, 24], pupille: S.pupille || .62, ...S.augeextra }; }
const obB = x => halb(tvon(x)), unB = x => halb(tvon(x)) * .93;
function schnabel(feld, normal) {
  const M = { P: [], N: [], C: [], K: [], D: [] }, G = B.gitter(M);
  const gitter = (P, w, farbe, kn, zu) => G(P.map(W), w, (p, i) => farbe(P[i], i), kn, i => W(zu(i)));
  /* Oberschnabel: Querschnitt mit gerundetem First, Farbe vom Ansatz zur Spitze (S.schnabelfarbe(t, hoch) möglich) */
  const SF = S.schnabelfarbe || (t => V.mi(HORN, SPITZ, auf(.35, 1, t)));
  { const P = [], w = 33, H = 60, m = []; for (let i = 0; i < H; i++) { const t = (i / (H - 1)) ** .9, f = first(t), k = kante(t), b = halb(t); for (let j = 0; j < w; j++) { const a = Math.PI * j / (w - 1), s = Math.sin(a), c = Math.cos(a); P.push([SX(t), mi(k, f, s ** .95), b * Math.sign(c) * Math.abs(c) ** .82]); m.push([SX(t) - .01, mi(k, f, .3), 0]); } }
    gitter(P, w, (p, i) => SF((Math.floor(i / w) / (H - 1)) ** .9, Math.sin(Math.PI * (i % w) / (w - 1)), true), 6, i => m[i]); }
  /* Unterschnabel */
  { const P = [], w = 19, H = 40, m = []; for (let i = 0; i < H; i++) { const t = i / (H - 1) * .97, o = kante(t) - .015, k = kinn(t), b = halb(t) * .93 * Math.sqrt(klemm((1 - t / .97) * 12)); for (let j = 0; j < w; j++) { const a = Math.PI * j / (w - 1); P.push([SX(t), mi(o, k, Math.sin(a) ** .85), b * Math.cos(a)]); m.push([SX(t), o + .02, 0]); } } gitter(P, w, (p, i) => SF(Math.floor(i / w) / (H - 1), Math.sin(Math.PI * (i % w) / (w - 1)), false), 7, i => m[i]); }
  const VORN = Math.min(10.6, SX(.62)), lippe = (x, unten) => { let z = 6; const y = spaltL(x); while (feld(W([x, y, z])) > 0 && z > .2) z -= .01; return mi(z, unten ? unB(x) : obB(x), auf(9.2, 10.1, x)); };
  for (const s of [1, -1]) { const H = 41, w = 11, P = [], m = [], kn = []; for (let i = 0; i < H; i++) { const e = i / (H - 1) * 2 - 1, u = e > 0, t = Math.abs(e), x = WK + (VORN - WK) * t ** 1.4, an = Math.PI / 2 * (1 + Math.sign(e) * auf(0, .9, x - WK)), y = spaltL(x), z = lippe(x, u), nn = V.e(V.mi(normal(W([x, y, z])), [0, 0, 1], auf(9.2, 10.1, x))), r = mi(.075, u ? .07 : .06, auf(0, .7, t)) * Math.sqrt(Math.max(.004, 1 - t ** 6)), auss = [Math.cos(an) * .12 - Math.sin(an), Math.cos(an), 0], A = V.e(V.p(auss, nn, -V.k(auss, nn))), c = V.p(V.p([x, y, z], nn, .05 * (1 - .6 * auf(8.8, 9.4, x))), A, r * .7);
      for (let j = 0; j < w; j++) { const a = 2 * Math.PI * j / (w - 1), p = V.p(V.p(c, A, r * Math.cos(a)), nn, r * .8 * Math.sin(a)); P.push([p[0], p[1], s * p[2]]); m.push([c[0], c[1], s * c[2]]); kn.push(6 + kiefer(x, u)); } } gitter(P, w, (p, i) => { const e = Math.abs(Math.floor(i / w) / (H - 1) * 2 - 1); return V.mi(LIPPE, HORN, auf(.35, .8, e)); }, kn, i => m[i]); }
  for (const u of [false, true]) { const H = 26, w = 13, P = [], m = [], kn = [], hinten = 6.8, vorn = SX(.93); for (let i = 0; i < H; i++) { const x = mi(hinten, vorn, i / (H - 1)), y = x > SB.x ? kante(tvon(x)) : spaltL(x), z = x < WK ? lippe(WK, u) * Math.sqrt(klemm((x - hinten) / (WK - hinten))) : x > VORN ? (u ? unB(x) : obB(x)) * .94 : lippe(x, u) * .985;
      for (let j = 0; j < w; j++) { const q = j / (w - 1) * 2 - 1, wo = .28 * (1 - q * q) * auf(hinten, 8.1, x) * (u ? mi(1, .12, auf(8.3, 9.2, x)) : 1) * auf(vorn, 10.5, x); P.push([x, y + (u ? -.8 * wo : wo), z * q]); m.push([x, y + (u ? -3 : 3), 0]); { const xi = x - .8 * (1 - q * q); kn.push(6 + (xi < WK ? .5 : kiefer(xi, u))); } } }
    gitter(P, w, p => V.mi([52, 30, 30], S.rachen || [118, 74, 72], auf(8.0, 9.4, p[0])), kn, i => [P[i][0], P[i][1] + (u ? -6 : 6) - (u ? -3 : 3), 0]); }
  /* Zunge */ { const H = 12, w = 9, P = [], m = []; for (let i = 0; i < H; i++) { const t = i / (H - 1), x = mi(8.4, Math.min(12.2, SX(.72)), t), b = .3 * Math.sqrt(Math.max(0, 1 - t ** 5)) + .01, y = spaltL(x) - .12 * (1 - t) - .03; for (let j = 0; j < w; j++) { const a = Math.PI * j / (w - 1); P.push([x, y + .1 * Math.sin(a) - .03 * Math.sin(a) ** 6, b * Math.cos(a)]); m.push([x, y - .5, 0]); } } gitter(P, w, p => V.mi([70, 40, 40], S.zunge || [128, 88, 84], auf(8.4, 9.6, p[0])), 7, i => m[i]); }
  /* Lider: schmaler Hautring */
  const A = auge(feld, normal), f0 = A.r / 1.06; for (const s of [1, -1]) { const n = [A.n[0], A.n[1], s * A.n[2]], X = V.e(V.x([0, 1, 0], n)), Y = V.x(n, X), vs = Math.sign(X[0]), w = 12, H = 57, P = [], m = [], f = []; for (let i = 0; i < H; i++) { const a = 2 * Math.PI * i / (H - 1), si = Math.sin(a), co = Math.cos(a), o1 = auf(-.05, .6, si), d = V.m(V.p(V.m(X, co * .78), Y, si * mi(.74, .62, auf(-.2, .4, si)) - co * vs * .05), f0), rho = V.l(d), h = Math.sqrt(Math.max(.01, A.r ** 2 - rho ** 2)), c = [A.m[0], A.m[1], s * A.m[2]], e = V.e(d); for (let j = 0; j < w; j++) { const t = j / (w - 1), br = mi(.24, .20, o1) * f0 * (S.ringbreit || .8), k = klemm(t / .5), aus = t < .55 ? br * k / 1.1 : br * (1 + (t - .55) * 2.2), hoch = Math.max(h - .06, t < .1 ? 0 : .80 * A.r - .07) + .11 * Math.sin(Math.PI * .5 * Math.min(1, k * 1.6)); let p = V.p(V.p(c, e, rho + aus), n, hoch); if (t > .6) { let g = [p[0], p[1], Math.abs(p[2])]; for (let q = 0; q < 3; q++) g = V.p(g, normal(g), -feld(g) + .05); g[2] *= s; p = V.mi(p, g, auf(.7, 1.0, t)); } if (t > .1 && t < .7) { const g = [p[0], p[1], Math.abs(p[2])], d = .03 - feld(g); if (d > 0) { const q = V.p(g, normal(g), d); q[2] *= s; p = q; } } P.push(p); m.push(c); const ring = S.ring || [24, 24, 28]; f.push(t > .72 ? V.mi(ring, S.ringaussen || V.m(ring, .8), auf(.72, 1, t)) : t < .12 ? [18, 17, 19] : V.mi(ring, V.m(ring, .8), o1 * .6)); } } G(P, w, (p, i) => f[i], 6, i => m[i]); }
  return M;
}
const imSchnabel = l => { if (l[0] < 9.75) return false; const t = tvon(l[0]); return l[0] > 10.4 && l[1] < first(t) + .3 || l[1] < first(t) - .02 && l[1] > kinn(t) + .02 && Math.abs(l[2]) < halb(t) + .04; };
const kahl = (p, A) => { const l = L(p); return Math.hypot(p[0] - A.ort[0], p[1] - A.ort[1], Math.abs(p[2]) - A.ort[2]) < A.r * 1.06 || imSchnabel(l) || l[0] > WK - .1 && Math.abs(l[1] - spaltL(l[0])) < .11; };

/* ==================== 3. Kleingefieder ==================== */
/* wo auf dem Vogel: u Lage auf der Achse (0 Schwanz, 8 Kopf), v 1 Rücken bis -1 Bauch, bein 0 bis 1 */
function wo(p, n) { const s = lage(p), x = p[0] - s.c[0], y = p[1] - s.c[1], b = x * s.n[0] + y * s.n[1], r = Math.hypot(b, p[2]) || 1, se = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, se), amBein = p[1] < SK.KNIE[1] + 1.4 ? auf(.6, .1, d) * auf(-.4, .4, rumpf(p)) : 0, l = L(p); return { u: s.u, v: b / r, bein: amBein, t, kopf: auf(...(S.kopfweit || [4.5, 2.5]), kopf(p)) * auf(...(S.kopfzone || [27.4, 28.4]), l[1] + .3 * (l[0] - 6)), s, l }; }
const FE = S.feder || 1.35, KF = (S.kopffeder || 1) * mi(1, KK, .75), SCHN = W([9.8, 32.7, 0]);
const laenge = (p, n, A) => { const w = wo(p, n), l = w.l, schn = Math.hypot(p[0] - SCHN[0], p[1] - SCHN[1], p[2]) / KK; let Le = linear([[0, 2.9], [1.5, 2.9], [3, 2.6], [4.5, 2.4], [5.5, 2.15], [6.4, 1.75], [7.2, 1.35], [8, 1.15]], w.u) * FE; Le = mi(Le, linear([[0, .34], [1.6, .46], [3, .72], [4.4, 1.0], [8, 1.45]], schn) * KF, w.kopf); Le = mi(Le, mi(2.4, 1.0, w.t), w.bein); Le *= 1 + .25 * auf(.5, 1.3, spaltL(l[0]) - l[1]) * auf(30, 30.8, l[1]) * auf(7.0, 8.0, l[0]); Le = mi(Le, Math.min(Le, .5), auf(8.1, 8.9, l[0]) * auf(.1, .4, spaltL(l[0]) - l[1]) * auf(27.5, 28.5, l[1])); const a = Math.hypot(p[0] - A.ort[0], p[1] - A.ort[1], Math.abs(p[2]) - A.ort[2]); return mi(Math.min(Le, .42), Le, auf(1.1, 2.4, a / (S.auge || .95) * .9)); };
const abstand = p => p[1] < SK.KNIE[1] - 1 && p[0] > -6 && bein(p, p[2] < 0 ? -1 : 1)[0] < .4 ? .21 : mi(.262, .175, auf(30, 32, L(p)[1])) * (S.dicht || 1);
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
  const nk = auf(KM[1] - 5.2 * KK, KM[1] - 3 * KK, p[1]) * auf(-.35, .25, w.v); if (nk > 0 && rausch(p[0] * 4 + 5, p[1] * 4, p[2] * 4) < nk * 1.2 - .1) return { ...S.kopffarbe({ x: el[0], y: el[1], z, r, l: w.l, q: Math.abs(p[2]) / KK, zz }), breit: .36, franse: .7, kehle: 0 };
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
  for (let r = 0; r < 7; r++) for (let i = 0; i < 7; i++) { const z = (i - 3.25 + (r % 2) * .5) * .55; lege(SK.SCHWANZ[0] - .6 + r * .72, SK.SCHWANZ[1] - 2.0 - r * .02, z * .9, (S.sdeck || 7.2) - r * .28, Math.min(r * .03, .12), .05, S.steiss({ z: z1(), r: z1() })); }
  for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) { const z = (i - 3 + (r % 2) * .5) * .52; lege(SK.SCHWANZ[0] - .3 + r * 1.05, SK.SCHWANZ[1] + 1.4 + r * .62, z * 1.2, 5.2 - r * .4, false, .06, S.buerzel({ z: z1() })); }
  /* Nasenborsten: nach vorn gerichtete Federn, die den Schnabelansatz bedecken (S.borsten Länge, 0 keine) */
  const nb = S.borsten ?? .8; if (nb) for (let r = 0; r < 7; r++) for (let i = 0; i < 13; i++) { const a = mi(.10, .90, (i + (r % 2) * .5) / 12.5) * Math.PI, x = 9.0 + r * .2, t = tvon(x), h = kante(t) + .1, q = [x, h + (first(t) - h) * Math.sin(a) ** .95, halb(t) * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** .82], n0 = V.e([.0, Math.sin(a), Math.cos(a) * 1.1]), d = V.e([1, -.10 * Math.sin(a) + .10 * (1 - Math.sin(a)), -.10 * Math.cos(a) + (z1() - .5) * .12]), n = V.e(V.p(n0, d, -V.k(n0, d))); R.push([W([q[0], q[1] + .05 * n[1], q[2] + .05 * n[2]]), { d, n, L: nb * KK * (.75 + .4 * z1()) * mi(1, .72, r / 6) * mi(.72, 1, Math.sin(a)), fall: .05, f: S.borste({ z: z1() }) }]); }
  return R;
}

/* ==================== 4. Flügel und Schwanz ==================== */
const FR = S.flrichtung || [-.906, -.423], ACHSE0 = S.bug || [6.6, 20.0], AD = FR, AN = [FR[1], -FR[0]], FZ = S.flz || .84;
const HM = [[-4, .1], [2, -.25], [8, -.45], [14, -.25], [19, .1], [24, .2], [32, -.7], [40, -1.8]], HH = [[-5, 2.0], [-3, 3.0], [-1, 3.9], [1, 4.5], [3, 5.0], [6, 5.25], [9, 5.3], [14, 4.8], [20, 3.7], [26, 2.7], [32, 2.0], [40, 1.6]].map(a => [a[0] * mi(1, FZ, .6), a[1] * FB * .95 * (S.flhoch || 1)]), HB = [[-5, 2.1], [-3.5, 2.9], [-2, 3.9], [0, 5.2], [2, 5.9], [5, 6.2], [9, 6.0], [14, 5.2], [19, 4.1], [24, 3.2], [30, 2.4], [40, 1.8]].map(a => [a[0], a[1] * FB]);
const { quer } = Greif3d.huellen({ ACHSE0, AD, AN, HM, HH, HB }), tafel = Greif3d.tafel;
const HANDG = [-2, 19], SPITZE = [.2, 27], PLF = S.hand || 1, TF = S.tief || 1;
const FEDERN = (() => {
  const F = [], neu = (g, i, f, z, o, Be, extra = {}) => F.push({ g, i, f, z, o, B: Be, ...extra });
  const arm = f => { const T = [[-.6, 19.1], [1.4, 14.4], [3.0, 9.3], [3.6, 5], [3.4, .8]], u = f * 4, i = Math.min(3, Math.floor(u)), t = u - i; return [mi(T[i][0], T[i + 1][0], t), mi(T[i][1], T[i + 1][1], t)]; }, vorn = Y => Y < 19 ? mi(-1.6, -3.0, auf(0, 12, Y)) : mi(-3.0, -.2, (Y - 19) / 9);
  /* runde Hand mit gefingerten äußeren Schwingen */
  const PL = S.hand10 || [18.2, 19.2, 20.8, 22.8, 25.2, 27.4, 28.4, 27.4, 24.2, 17.5], PW = [9, 13.5, 19, 25.5, 33, 41, 49.5, 58, 67, 76], FI = S.finger ?? 0;
  for (let i = 0; i < 10; i++) { const f = i / 9, zt = (S.zu10 || [25.5, 27.2, 28.9, 30.6, 32.3, 34.0, 35.6, 36.8, 37.0, 33.5])[i] * FZ; neu(0, i, f, { a: [mi(9, 6, f), mi(-1.9, -3.4, f)], b: [zt, quer(zt, mi(.85, .25, f))], h: .02 + .02 * f }, { p: [mi(HANDG[0] + 1.0, SPITZE[0], f), mi(HANDG[1] + .9, SPITZE[1], Math.pow(f, .85))], w: PW[i], L: PL[i] * PLF, h: -.035 * i }, i > 9 - FI ? 1.4 : 1.7, { finger: i > 9 - FI ? 1 : 0, weit: i > 9 - FI ? 1.5 : 1.42 }); }
  const NA = 13; for (let i = 0; i < NA; i++) { const f = i / (NA - 1), s = auf(.62, 1, f), zt = mi(21.5, 27.8, auf(0, .62, f)) * FZ - 5.0 * s + .3 * wuerfel(i, 1); neu(i > 9 ? 6 : 1, i, f, { a: [mi(5, 9.5, f), quer(8, mi(-.52, .85, f) + .2 * auf(.7, 1, f))], b: [zt, quer(zt, mi(-.72, 1.1, Math.pow(f, .9)) + .28 * auf(.72, 1, f))], h: .14 + .011 * i }, { p: arm(f), w: mi(9, -6, f), L: (mi(18.6, 18.0, f) - 5.0 * s + .6 * Math.sin(Math.PI * f)) * TF, h: .02 + .03 * i }, i > 9 ? 1.75 : 1.65); }
  for (let i = 0; i < 10; i++) { const f = i / 9; neu(2, i, f, { a: [mi(4.6, 3.4, f), mi(-2.6, -3.7, f)], b: [mi(14.5, 12.8, f) * FZ, mi(-2.7, -3.5, f)], h: .28 }, { p: [mi(HANDG[0] + .3, SPITZE[0] - .4, f), mi(HANDG[1] + .6, SPITZE[1] - .4, f)], w: mi(14, 78, Math.pow(f, 1.1)), L: mi(7.0, 6.6, f) * TF, h: .28 }, 1.05, { art: 1 }); }
  for (let i = 0; i < 3; i++) neu(5, i, i / 2, { a: [3.0, -2.8 - .1 * i], b: [10 - 1.7 * i, -3.3 - .1 * i], h: .34 + .05 * i }, { p: [-2.2, 19.6 + .3 * i], w: 60 + 7 * i, L: 6.2 - 1.1 * i, h: .4 + .06 * i }, .8);
  const reihe = (n, art, z0, z1, bo, L0, Be, vo, ho) => { for (let i = 0; i < n; i++) { const k = art * 17 + i, f = klemm((i + (art % 2) * .5) / (n - .5)), r = arm(f), x = mi(r[0], vorn(r[1]), vo), L1 = L0 * (1 + .08 * wuerfel(k, 2)), zt = (mi(z0, z1, f) + bo * Math.sin(Math.PI * f) + .36 * wuerfel(k, 3) + (art > 3 ? 1.3 * Math.pow(1 - f, 3) : 0)) * FZ, a = mi(-.60, .86, f) + .035 * wuerfel(k, 4); neu(2, i, f, { a: [zt - L1, quer(Math.max(1, zt - L1), a * .98)], b: [zt, quer(Math.max(1, zt), a)], h: .28 + .05 * (art - 2) }, { p: [x, mi(r[1], r[1] * 1.03, vo)], w: mi(10, -6, f) + 3 * wuerfel(k, 5), L: L0 * mi(1, .84, auf(.7, 1, f)) * (1 + .05 * wuerfel(k, 6)) * TF, h: ho + .012 * i }, Be * (1 + .12 * wuerfel(k, 7)), { art, weit: 1.9 - .06 * art }); } };
  reihe(11, 2, 15.4, 20.4, .6, 8.2, .86, .08, .46);
  reihe(9, 3, 12.0, 16.4, .7, 6.0, 1.0, .30, .60);
/* kleine Decken: ar 4, 6, 7. Die 5 bleibt frei, sie steht im Muster nur für die Schulterfedern */ reihe(8, 4, 9.4, 12.9, .65, 5.0, 1.08, .46, .66); reihe(8, 6, 6.4, 9.4, .5, 4.4, 1.04, .66, .58); reihe(7, 7, 3.4, 5.8, .4, 3.9, 1.0, .90, .48);
  for (let r = 0; r < 5; r++) for (let i = 0; i < 14; i++) { const f = i / 13, a = arm(f), x = mi(a[0], vorn(a[1]), [.05, .28, .48, .68, .88][r]); neu(3, i, f, { a: [mi(5, 9, f), mi(-2.6, 3.4, f)], b: [mi(10, 14, f), mi(-2.6, 3.4, f)], h: .06 }, { p: [x, a[1]], w: mi(10, -6, f), L: [6.6, 5, 4.2, 3.8, 3.1][r] * TF, h: -.24 - .07 * r }, 1.25 - .07 * r, { art: r, unter: 1 }); }
  for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) { const f = i / 9; neu(3, i, f, { a: [mi(5, 4, f), mi(-2.6, -3.5, f)], b: [mi(12, 10, f), -3.1], h: .05 }, { p: [mi(HANDG[0] + .3 - r * .6, SPITZE[0] - .3 - r * .2, f), mi(HANDG[1] + .5, SPITZE[1] - .3, f)], w: mi(14, 78, Math.pow(f, 1.1)), L: mi([6.6, 4.6, 3.0][r], [5.4, 3.7, 2.6][r], f) * TF, h: -.42 - .07 * r }, 1.1, { art: 5 + r, unter: 1 }); }
  return F;
})();
const SCHULTER = (() => { const Sc = []; for (let r = 0; r < 7; r++) for (let i = 0; i < 4; i++) { const k = r * 11 + i, f = (i + (r % 2) * .5) / 3.5, zt = [3.1, 5.2, 7.5, 9.9, 12.4, 15.1, 17.8][r] * FZ - f * [.2, .4, .65, 1.0, 1.5, 2.0, 2.4][r] + .45 * wuerfel(k, 11), Le = [4.0, 4.5, 5.0, 5.7, 6.5, 7.3, 8.0][r] * (1 + .06 * wuerfel(k, 12)), a = mi(1.50, .56, f) + .04 * wuerfel(k, 13); Sc.push({ a: [zt - Le, quer(Math.max(0, zt - Le), a + .03)], b: [zt, quer(Math.max(0, zt), a - .02)], h: [.42, .62, .72, .76, .76, .74, .7][r], B: [.9, 1.0, 1.1, 1.18, 1.25, 1.28, 1.25][r] * (1 + .08 * wuerfel(k, 14)), r, i }); } return Sc; })();
const BUERZEL = (() => { const Sc = [], Y = [[7, 5.2], [10, 4.9], [14, 4.2], [17, 3.0], [21, 1.8], [26, .35]], Z = [[7, 5.0], [12, 4.1], [15, 3.0], [19, 2.4], [26, 2.1]], C = [[7, 0], [16, .3], [26, -1.3]], pt = (u, a) => { const c = tafel(C, u), y = c + (tafel(Y, u) * FB - c) * Math.cos(a), z = tafel(Z, u) * FB * Math.sin(a); return [ACHSE0[0] + AD[0] * u + AN[0] * y, ACHSE0[1] + AD[1] * u + AN[1] * y, z]; }; [[15, 23.5, 5], [12, 20, 5], [9.4, 16, 4]].forEach(([u0, u1, n], r) => { for (let i = 0; i < n; i++) { const a = ((i + .5) / n * 2 - 1) * 1.05, e = u1 - 1.4 * a * a + .3 * wuerfel(i, r + 20); Sc.push({ P: [pt(u0, a), pt((u0 + e) / 2, a * .97), pt(e, a * .9)], w: [[.4, 1, 1], [0, .4, .9], [0, 0, .35]][r], a, r, i, B: 1.4 }); } }); return Sc; })();
/* Schwanz: lang und schmal, leicht gerundet (äußere Federn kürzer) */
const SL = S.schwanz || 21, SCHWANZ = { richtung: [...SR, 0], oben: [SR[1], -SR[0], 0], federn: [...Array(12)].map((_, i) => { const s = i % 2 ? 1 : -1, k = Math.floor(i / 2), f = (k + .5) / 6; return { s, k, w: [s * f * 3.0, s * f * (S.faecher || 48)], z: s * f * 1.05, dach: [s * f * .9, s * f * .12], hoch: [.4 - k * .08 - f * f * .7 - (s > 0 ? .04 : 0), .4 - k * .08 - (s > 0 ? .04 : 0)], L: SL - (S.stufe ?? 0) * k * k, B: S.schwanzbreit || 1.6, bi: -.015, zz: (i * .37 + .2) % 1, sw: .010 }; }) };

/* ==================== 6. Beine, Rumpfform im Flug, Verhalten ==================== */
const bf = S.fuss || 1;
const BEIN = { farbe: S.beinfarbe || [36, 36, 41], kralle: [18, 18, 21], knie: (S.lauf || .33) * 1.02, lauf: [S.lauf || .33, .08, .10], sohle: .36,
  zehen: [[.42, 2.7 * bf], [0, 3.5 * bf], [-.42, 2.6 * bf]], zehR: [.34 * bf, .22 * bf, .07], hinten: [1.7 * bf, 1.5 * bf], krallen: [1.0 * bf, 1.15 * bf, 1.0 * bf], krallR: [.19 * bf, .015], befiedert: null };
const FORM = { schmal: [[.94, .88, .86], [.90, .80, .84], [.88, .76, .82], [.86, .76, .82], [.86, .78, .84], [.86, .82, .84], [.90, .86, .84], [.96, .94, .88], [1, 1, .96]], beuge: [0, 0, 0, .06, .20, .40, .50, .40, 0], knieFlug: [3.4, 1.6, .42], laufFlug: .42 };
/* Tempo, Stimme und Flug kommen aus dem Satz „singvogel“ in js/greif3d-leben.js */
const vhm = (a, b) => { const r = { ...a }; for (const n in b) r[n] = b[n] && typeof b[n] === "object" && !Array.isArray(b[n]) ? vhm(a[n] || {}, b[n]) : b[n]; return r; };
const VH = vhm({
  nick: -.52,
  flug: { hub: [.12, .10, .26], amp: [.50, .66, .40], hand: .10, dreh: [.02, .22], pfeil: [.10, .10], last: [.13, .08], faecher: [.42, .22, .9], bob: .9, kopf: [1.7, -1.0, -.05] },
  flugfuss: [[-10.5, 1.6, 1.4], [6.6, -9.4, 2.5]], beinMax: Math.hypot(...[0, 1, 2].map(i => SK.KNIE[i] - SK.FERSE[i])) + Math.hypot(...[0, 1, 2].map(i => SK.FERSE[i] - SK.FUSS[i])) - .5, bein: { rast: [1.2, 7.0, .8, .95, .55], streck: [-8.4, 2.8, -.9, .55, 1.15] },
  putz: { brust: { kd: .25, kn: -1.55, kr: .10, hv: 1.9, hh: -2.2, hs: .4, plust: .28, nick: .05 }, schulter: { kd: 1.75, kn: -.8, kr: .10, hv: -1.2, hh: -1.4, hs: 2.0, plust: .15, nick: .03 }, ruecken: { kd: 2.65, kn: -.55, kr: 0, hv: -2.0, hh: -1.0, hs: 1.2, plust: .2, nick: 0 }, fluegel: { kd: 1.68, kn: -.95, kr: .26, hv: -1.1, hh: -2.0, hs: 2.7, plust: .15, nick: 0, roll: .03, fl: .38 } },
  satz: "singvogel"
}, S.vh || {});
const FF = VH.flugfuss[0], HU = SK.HUEFTE, FLUG = { flug: 1, nick: VH.nick, schlank: 1, fl: 1, fr: 1, al: .12, ar: .12, hl: .10, hr: .10, pl: .06, pr: .06, last: .08, faecher: .42, hv: VH.flug.kopf[0], hh: VH.flug.kopf[1], fuss: [1, -1].map(q => [HU[0] + FF[0], HU[1] + FF[1], FF[2] * q, 0, .8, 2.6]), bodenlos: true };
const WT = S.spann || 56, MY = 16, FLUGBILDER = { unten: [90, -78, [-2, MY, 0], WT * .98, FLUG], oben: [90, 78, [-2, MY, 0], WT * .98, FLUG], flug: [35, -16, [-2, MY, 0], WT * .98, FLUG], flugs: [0, 4, [-3, MY, 0], 29, FLUG], flugv: [90, 2, [0, MY + 2, 0], WT * .98, FLUG], foben: [85, 50, [4, MY, 0], 24, FLUG] };
const KV = W([8.6, 32.6, 0]), SV = [-3, 17, 0], PF = { flug: 1, nick: VH.nick, schlank: 1, fl: 1, fr: 1, hv: VH.flug.kopf[0], hh: VH.flug.kopf[1], fuss: FLUG.fuss, bodenlos: true }, BP = VH.putz.brust, BPH = { kd: -BP.kd, kn: BP.kn, hv: BP.hv, hh: BP.hh, hs: BP.hs, lid: .1 }, KX = KM[0] + 5, KY = 18;
const SE = SK.SCHWANZ, hinten = SE[0] + SR[0] * SL - .6, oben = KM[1] + 3.6 * KK + (S.haube || 0);
return {
  saat: 20261231 + (S.saat || 0),
  app: { bau: "greif", box: [[hinten, W([SB.x + SB.lang, 32, 0])[0] + .5], [-.8, oben]], mitte: [0, 16, 0], stand: [SK.FUSS[0], 0, SK.FUSS[2]], spann: WT, schwanz: SL, wesen: { gleiten: S.gleiten ?? .3, gewichte: S.gewichte || {}, ...(S.klettern ? { klettern: S.klettern } : {}) } },
  K, auge, schnabel, kahl, GF: { laenge, abstand, strich, farbe, reihen },
  haut: { h: .42, tief: p => -.16 - .4 * auf(15, 19, p[1]) * auf(KM[1] - 1, KM[1] - 3.5, p[1]) },
  mund: { zMax: 8, yMin: W([0, 29.2, 0])[1], innen: (x, y, z) => { const l = L([x, y, z]), t = tvon(l[0]); return l[0] >= 9.75 && l[1] < first(t) - .1 && l[1] > kinn(t) + .1 && Math.abs(l[2]) < halb(t); }, kehlAb: W([7, 0, 0])[0] },
  fl: { ACHSE0, AD, AN, HM, HH, HB, FEDERN, SCHULTER, BUERZEL, buerzelAr: 10, p: { schulter: [1.8, 2.7, 3.3 * FB], hand: HANDG, knick: [17, 20], hd: 19.3, ...S.flp } },
  sw: SCHWANZ, bein: BEIN, form: FORM, vh: VH, haken: {},
  schatten: { r: [32, 64], mitte: [[-3, 14], [0, 18]] }, kopfExtra: {},
  ansichten: { ...FLUGBILDER, seite: [0, 3, SV, 27, {}], links: [180, 3, SV, 27, {}], schraeg: [38, 6, SV, 27, { kd: -.2 }], vorn: [90, 4, [0, 16, 0], 24, {}], hinten: [-90, 10, [-4, 15, 0], 24, {}], schulter: [-38, 12, SV, 27, { kd: .9 }], brust: [50, 3, [6, 20, 0], 10, {}], beine: [35, 5, [0, 6, 0], 8, {}], ruecken: [-20, 50, SV, 24, {}],
    kopf: [0, 2, [KV[0], KV[1], 0], 7.5, {}], kopf3: [40, 3, [KV[0], KV[1], 0], 7.5, {}], kopfv: [82, 2, [KV[0], KV[1], 0], 7.5, {}], kopfo: [30, 45, [KV[0], KV[1], 0], 8, {}], kinn: [75, -40, [KV[0], KV[1], 0], 7.5, {}], offen: [40, 3, [KV[0], KV[1], 0], 7.5, { schnabel: .4, kehle: .3 }],
    fkopfs: [0, 0, [KX, KY, 0], 9, PF], fkopfo: [70, 40, [KX, KY, 0], 9, PF], fkopfu: [80, -25, [KX, KY, 0], 9, PF], brustputz: [40, 4, [9, 22, 0], 11, BPH], brustputzv: [75, 12, [9, 22, 0], 11, BPH], ...S.ansichten }
};
};

/* Farben der großen Federn als Tabelle, daraus der Schattierer-Text (glsl der Art). Farben wie sonst als [r, g, b] 0 bis 255.
   T: hand (Handschwingen, i 0 innen bis 9 außen), arm (Armschwingen, i 0 außen bis 9 innen), schirm (i 10 bis 12), handdecken, daumen, grosse (i 0 außen bis 10 innen), mittlere, kleine, schulter, buerzel, unter (Unterflügel),
      schwanz { alle, innen (k 0), 1 … 4, aussen (k 5) }, dazu schwanzunter. Wird im angelegten Flügel vor allem die Außenfahne sichtbar.
   Je Eintrag: c Grund; aussen, aussenstark (.8), aussenab, aussenbis: Farbe der Außenfahne von … bis (0 Ansatz, 1 Spitze); kante, kantebreit (.25): nur der schmale Rand der Außenfahne;
      innenfahne; saum, saumbreit (.2): ringsum; basis, basislang (.3); spitze, spitzelang (.2); mitte, mittebreit (.35): dunkler Keil am Schaft; streu (.1) Hell und Dunkel von Feder zu Feder;
      nach: i => ({ … }) Abweichungen je Feder (wird beim Bauen für jedes i ausgewertet).
   zusatz: eigener GLSL-Text am Ende (g, ar, i, x, y, r, un, c stehen bereit), extra: weitere Felder von glsl */
const L1 = x => { x /= 255; return x * x * (x * .305306 + .682171) + x * .0125229; }, v3 = c => `vec3(${ton(c).map(x => Math.max(L1(x), .0005).toFixed(4)).join(",")})`, z = x => (+x).toFixed(3);
const eintrag = e => { let t = `c=${v3(e.c)}*mix(${z(1 - (e.streu ?? .1))},${z(1 + (e.streu ?? .1))},h1);`;
  if (e.mitte) t += `c=mix(c,${v3(e.mitte)},smoothstep(${z(e.mittebreit ?? .35)},${z((e.mittebreit ?? .35) * .55)},r)*smoothstep(1.,.86,y));`;
  if (e.innenfahne) t += `c=mix(c,${v3(e.innenfahne)},step(x,0.)*.85);`;
  if (e.aussen) t += `c=mix(c,${v3(e.aussen)},step(.03,x)*${z(e.aussenstark ?? .8)}*smoothstep(${z((e.aussenab ?? .08) - .05)},${z((e.aussenab ?? .08) + .05)},y)*smoothstep(${z((e.aussenbis ?? .97) + .05)},${z((e.aussenbis ?? .97) - .05)},y));`;
  if (e.saum) t += `c=mix(c,${v3(e.saum)},smoothstep(${z(1 - (e.saumbreit ?? .2) * 1.25)},${z(1 - (e.saumbreit ?? .2) * .75)},kr));`;
  if (e.kante) t += `c=mix(c,${v3(e.kante)},step(0.,x)*smoothstep(${z(1 - (e.kantebreit ?? .25) * 1.2)},${z(1 - (e.kantebreit ?? .25) * .8)},r)*smoothstep(${z((e.kanteab ?? .1) - .05)},${z((e.kanteab ?? .1) + .05)},y)*smoothstep(${z((e.kantebis ?? .95) + .04)},${z((e.kantebis ?? .95) - .04)},y));`;
  if (e.basis) t += `c=mix(c,${v3(e.basis)},smoothstep(${z((e.basislang ?? .3) + .03)},${z((e.basislang ?? .3) - .03)},y));`;
  if (e.spitze) t += `c=mix(c,${v3(e.spitze)},smoothstep(${z(1 - (e.spitzelang ?? .2) - .03)},${z(1 - (e.spitzelang ?? .2) + .03)},y+ax*.08));`; return t; };
/* gleiche Texte für mehrere i zusammenfassen */
const feld = (e, von, bis) => { if (!e.nach) return eintrag(e); const T = []; for (let i = von; i <= bis; i++) { const t = eintrag({ ...e, ...e.nach(i) }), l = T[T.length - 1]; if (l && l.t === t) l.b = i; else T.push({ t, b: i }); } return T.map((q, k) => k === T.length - 1 ? `{${q.t}}` : `if(i<${z(q.b + .5)}){${q.t}}`).join("else "); };
module.exports.fluegel = (T, extra = {}) => {
  const U = T.unter || { c: [200, 198, 190] }, W = T.schwanz || {}, alle = W.alle || { c: [60, 60, 64] }, SU = T.schwanzunter || { c: V.mi(alle.c, [150, 150, 150], .45) }, hd = T.handdecken || T.hand, sf = k => ({ ...alle, ...(k === 0 ? W.innen : k === 5 ? W.aussen : 0), ...W[k] });
  return { konst: T.konst || "", muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un){${eintrag({ c: V.mi(U.c, T.hand.c, .55), aussen: null })}c=mix(c,${v3(V.mi(U.c, T.hand.c, .25))},step(x,0.)*smoothstep(.7,.2,y));}else{${feld(T.hand, 0, 9)}}}
  else if(g<1.5){if(un){c=${v3(V.mi(U.c, T.arm.c, .45))};}else{${feld(T.arm, 0, 9)}}}
  else if(g>5.5){if(un){c=${v3(V.mi(U.c, T.arm.c, .45))};}else{${feld(T.schirm || T.arm, 10, 12)}}}
  else if(g<2.5){
    if(ar>9.5){${eintrag(T.buerzel)}}
    else if(ar<1.5){${feld(hd, 0, 9)}}
    else if(ar<2.5){${feld(T.grosse, 0, 10)}}
    else if(ar<3.5){${feld(T.mittlere, 0, 8)}}
    else if(ar>4.5&&ar<5.5){${eintrag(T.schulter)}}
    else{${feld(T.kleine, 0, 7)}}}
  else if(g<3.5){${eintrag(U)}}
  else if(g<4.5){if(un){${T.schwanzunter ? eintrag(SU) : `if(i<4.5){${eintrag(SU)}}else{${eintrag(sf(5))}}`}}else{${feld({ c: [0, 0, 0], nach: sf }, 0, 5)}}}
  else if(g<5.5){if(un)c=${v3(U.c)};else{${feld(T.daumen || hd, 0, 2)}}}
  ${T.zusatz || ""}
`, schaft: [.08, .075, .075], bauch: [.3, .28, .24], lid: [[.012, .011, .013], [.05, .045, .045]], glanz: [.8, .8, .85], hornglanz: .5, rund: [.30, .32, .45, .45, .22, .40], kerbe: [.72, .70, .58, .74, .88], atem: [20, 13], ...extra };
};

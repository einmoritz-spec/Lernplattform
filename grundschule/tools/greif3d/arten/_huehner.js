/* Gemeinsames der Hühnervögel (Rebhuhn, Fasan, Auerhuhn, Birkhuhn, Haselhuhn, Alpenschneehuhn, Steinhuhn), keine eigene Art. Abgeleitet von _kraehen.js.
   Die Art-Dateien geben Maße, Farben und Muster mit, alle Maße S stehen mit Grundwert des Rebhuhns unten. Vorbild: rebhuhn.js, fasan.js.
   Maße in Bauplan-cm, Blick +x, oben +y, rechte Seite +z, Boden y = 0. Kopf höchstens y 40 (Datei fasst 40,9): bei hochbeinigen Arten bezug_cm größer wählen.
   Was eine Art angeben kann (S, Grundwert in Klammern):
     Körper   achse (8 Punkte [x, y, oben, unten, seitlich] vom Schwanzansatz zum Hals), fuelle (1, Höhe des Rumpfs), breit (1, Breite), sk (einzelne Gelenke),
              hals { a [7.4, 23.5] Ansatz }, die Halslänge folgt aus kopfmitte und achse Punkt 6 und 7
     Kopf     kopf (.95 Größe), kopfmitte ([11.6, 35.8] Welt), kopfbreit (1), kopfplus (Wülste [[x, y, z, rx, ry, rz]] im Kopfmaß), auge (.72), augenort, iris, pupille, ring, ringbreit, augeextra
     Schnabel schnabelform { lang 4.3, hoch 1.25, tief .85, dick .95, first 1.7, kinn 1.4, haken .55 }, horn, spitz oder schnabelfarbe(t, hoch, oben), lippe, rachen, zunge
     Kopfschmuck
              rose { farbe, dick .45, lang 2.6, hoch 1.25 }  rote nackte Wulst über dem Auge (Rose), lang halbe Länge, hoch Abstand über der Augenmitte
              nackt({x, y, q}) 0 bis 1: nackte Haut (Gesicht des Fasans), dort kurze glatte Körnchen; x, y vom Auge aus im Kopfmaß
              schopf { x, y, z, L, n, richtung [x, y, z], beide (true: zwei Büschel wie Federohren), farbe({z}) }  Ort im Kopfmaß
              bart { L, n, farbe({z}) }  Federbart unter dem Schnabel (Auerhahn, Steinhuhn nicht)
     Lagen    lagen({ lege, seite, z, feld, normal })  eigene Federreihen: lege(punkt, richtung, länge, feder) auf den Körper, seite(x, y, s) Punkt auf der Flanke
     Flügel   bug ([7.6, 23.2]), flrichtung ([-.952, -.305]), flz (.60 Länge angelegt), flhoch (.68 Höhe der Deckfläche als Anteil), flsitz (.30 Mitte der Deckfläche über der Rumpfmitte), spann (36 halbe Spannweite), hand10, finger (6), fltief (1.12)
     Schwanz  schwanzform "kurz" | "stufen" | "faecher" | "leier", schwanz (13 Länge), schwanzbreit (1.5), stufe (kurz .1, stufen .74), faecher (Grad), paare (8),
              leier (.45 Krümmung der äußeren Federn), schwanzrichtung ([-1, .02])
     Beine    fuss (1 Zehengröße), lauf (.62 Halbmesser), beinfarbe, kralle, schenkel ([2.7, .9]), befiedert null oder { bis (1 ganzer Lauf), reihen, rund, L, B, dick }
              (Farbe dazu glsl.lauf, linear), zehenfedern (0 bis 1: dicke, befiederte Zehen, Farbe dann beinfarbe)
     Balz     vh.balz { schwanz (1.35), faecher (1), hals (3), nick (.2), fluegel (.45), takt (1.1) }, ohne vh.balz gibt es sie nicht (Auerhahn, Birkhahn)
     Verhalten vh (gang, rufen, schwirr), gewichte, gleiten
     Farben   kopffarbe({x, y, z, r, l, q}) x, y vom Auge aus im Kopfmaß; ruecken({u, v, z, r, zz, p}), unten({u, v, z, r, zz, h, mitte, p, L}), hose, steiss, buerzel:
              je { c, rand, randb, typ, mc, w, franse, breit, heb, kehle }. typ 1 Strich am Schaft in mc (heller Schaftstrich), 2 Querwellen (w Anzahl, Farbe mc), 3 Spitzenfleck
     GLSL     die Art gibt glsl.muster selbst an; glsl.konst kann HUHN_GLSL (Wellen, Bänder, Schaftstrich) voranstellen
     u Lage auf der Achse: 0 Schwanzansatz, 3 bis 5 Brust und Rücken, 6 bis 8 Hals */
"use strict";
const { klemm, mi, auf, V, kurve, tafel: linear, rausch } = require("../rechnen.js"), B = require("../bau.js"), { kugel, kegel, weich, wuerfel } = B;
require("../../../js/greif3d.js");
const HUHN_GLSL = `
/* feine Querwellen quer zum Schaft: n je Feder, unregelmäßig */
float welle(float x,float y,float n,float z){float s=y*n+x*x*1.3+(ra1(x*5.,z*37.)-.5)*.55+z*7.;float w=fwidth(s)+.08;return mix(smoothstep(.5-w,.5+w,.5+.5*sin(s*6.2832)),.5,smoothstep(.35,.9,w));}
/* heller Schaftstrich, nach vorn spitz */
float strich(float ax,float y,float b){float w=fwidth(ax)+.008;return smoothstep(b+w,b-w,ax/max(.15,smoothstep(1.02,.55,y)))*smoothstep(.98,.90,y);}
`;
module.exports = (S, kleid) => {
const BR = S.breit || 1, FUE = S.fuelle || 1, KK = S.kopf || .95, KM = S.kopfmitte || [11.5, 34.9], KB = S.kopfbreit || 1;
const W = l => [KM[0] + KK * (l[0] - 6.2), KM[1] + KK * (l[1] - 33.4), KK * l[2]], L = p => [6.2 + (p[0] - KM[0]) / KK, 33.4 + (p[1] - KM[1]) / KK, p[2] / KK];

/* ==================== 1. Körper ==================== */
const SR = S.schwanzrichtung || [-.9998, .02];
/* S.achse: acht Punkte [x, y, oben, unten, seitlich] vom Schwanzansatz bis in den Hals, der neunte folgt dem Kopf */
const ACHSE = [...(S.achse || [[-9.5, 16.8, 2.0, 2.6, 2.6], [-6.8, 16.5, 4.4, 5.6, 4.5], [-3.6, 16.5, 6.6, 8.2, 6.3], [0, 17.1, 7.7, 9.6, 7.3], [3.7, 18.5, 7.9, 10.0, 7.4], [7.0, 21.2, 7.0, 8.9, 6.6], [9.2, 25.2, 5.4, 6.3, 5.2], [10.2, 30.0, 3.7, 3.9, 3.6]]).map((a, i) => [a[0], a[1], a[2] * (i && i < 7 ? FUE : 1), a[3] * (i && i < 7 ? FUE : 1), a[4] * (i < 7 ? BR : 1)]), [KM[0] - .7, KM[1] - 1.0, 2.9 * KK, 2.9 * KK, 3.0 * KK]];
const SK = { HUEFTE: [.2, 13.4], KNIE: [2.6, 10.6, 3.1], FERSE: [-.9, 5.6, 2.8], FUSS: [1.2, .5, 2.9], HALS_A: [7.4, 23.5], HALS_TA: [.52, .854], HALS_H: [KM[0] - .9, KM[1] - 1.4], HALS_TH: [.35, .937], SCHWANZ: [-9.0, 17.4], KIEFER: W([6.7, 32.1, 0]).slice(0, 2), SCHNABEL: W([15, 31.6, 0]).slice(0, 2), ACHSE: ACHSE.map(a => a.slice(0, 2)), ...S.sk };
const { lage, rumpf } = B.achse(ACHSE);
/* Schnabel im Kopfmaß als Formel, t 0 am Ansatz (unter den Federn) bis 1 an der Spitze. lang, hoch (Ober-), tief (Unterschnabel), dick (halbe Breite), first (groß: lange gerade, dann rund gebogen), haken (Spitze senkt sich) */
const SB = { x: 8.9, lang: 3.8, hoch: 1.25, tief: .85, dick: .95, first: 1.7, kinn: 1.4, haken: .55, ...S.schnabelform };
const SX = t => SB.x + SB.lang * t, tvon = x => klemm((x - SB.x) / SB.lang), kante = t => 32.0 - .2 * t - SB.haken * t ** 3, first = t => kante(t) + SB.hoch * Math.pow(1 - t ** SB.first, .8), kinn = t => { const q = Math.min(1, t / .97); return kante(t) - .015 - SB.tief * Math.pow(1 - q ** SB.kinn, .9); }, halb = t => SB.dick * Math.pow(1 - t ** 1.35, .85) + .02;
/* unter dem Auge zum Schnabel hin schmal (Kopfmaß) */
const schmal = l => [l[0], l[1], l[2] * (1 + .75 * auf(7.0, 9.0, l[0]) * auf(33.0, 31.9, l[1]) * auf(27.4, 30.6, l[1]))];
/* Kopf: kleiner runder Schädel, gewölbter Scheitel, kurzer kräftiger Schnabelansatz */
function kopf0(p) { const q = [p[0], p[1], Math.abs(p[2])], b = KB;
  let d = kugel(p, [6.1, 33.4, 0], [3.5, 3.15, 3.05 * b], -.05); d = weich(d, kugel(p, [6.0, 32.1, 0], [3.1, 2.6, 3.0 * b], -.1), 1.2); d = weich(d, kugel(p, [7.8, 33.1, 0], [1.9, 2.0, 1.8 * b], -.3), 1.0);
  d = weich(d, kegel(p, [7.8, 32.45, 0], [9.7, 32.2, 0], 1.45, .92 * SB.dick)[0], .9);
  for (const k of S.kopfplus || []) d = weich(d, kugel(q, [k[0], k[1], k[2]], [k[3], k[4], k[5]], 0), .5);
  d = -weich(-d, kugel(q, [8.45, 33.55, 3.05 * b], [1.3, .75, 1.0], 0), .6); return d; }
const kopf = p => KK * kopf0(schmal(L(p)));
const kopfW = p => { const l = schmal(L(p)); return KK * kopf0(l); };
const SCH = S.schenkel || [3.1, 1.0];
const bein = (p, s) => kegel(p, [SK.KNIE[0] - .7, SK.KNIE[1] + .9, SK.KNIE[2] * s * .95 * BR], [SK.FERSE[0] + .25, SK.FERSE[1] + .9, SK.FERSE[2] * s], SCH[0], SCH[1]);
const genau = p => { let d = rumpf(p); if (p[1] > KM[1] - 6.5) d = weich(d, kopf(p), 1.4); if (p[1] < SK.KNIE[1] + 4) for (const s of [1, -1]) d = weich(d, bein(p, s)[0], 1.3); return d; };
const KISTE = [[ACHSE[0][0] - 3.5, KM[0] + 6], [3.5, KM[1] + 5], [-11, 11]], { feld, normal } = B.feld(genau, KISTE);
const bogen = B.bogen(SK);
/* Mundspalt im Kopfmaß: vom Zahn am Schnabel zum Winkel unter dem vorderen Augenrand */
const WK = 8.35, SPALT = [...[.35, .3, .25, .2, .15, .1, .05, 0].map(t => [SX(t), kante(t)]), [WK, 31.93], [6.8, 31.65]];
const spaltL = x => { if (x >= SPALT[0][0]) return SPALT[0][1]; for (let i = 1; i < SPALT.length; i++) if (x >= SPALT[i][0]) { const a = SPALT[i], b = SPALT[i - 1]; return mi(a[1], b[1], (x - a[0]) / (b[0] - a[0])); } return SPALT[SPALT.length - 1][1]; };
const WINKEL = W([WK, 0, 0])[0], spalt = x => W([0, spaltL(6.2 + (x - KM[0]) / KK), 0])[1];
const WEICH = .8, kiefer = (x, unten, dy = 0) => { const g = auf(6.9, WK, x), t = klemm((x - WK) / WEICH), r = .5 * Math.sqrt(1 - (1 - t) ** 2), n = auf(1.0, 0, dy); return unten ? g * mi(1, .5 + r, n) : g * (.5 - r) * n; };
function knochen(p, seite) {
  if (p[1] < SK.KNIE[1] + 1.6 && p[0] > -6) { const s = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, s); if (d < .4 && (t > .25 || rumpf(p) > .2)) return [0, s > 0 ? 8 : 9, auf(.05, .6, t)]; }
  if (p[1] < SK.HALS_A[1] - 3 || p[0] < -3) return p[0] < SK.SCHWANZ[0] + 1 ? [0, 10, auf(SK.SCHWANZ[0] + 1, SK.SCHWANZ[0] - 1, p[0])] : [0, 0, 0];
  let b = 0, d = 1e9; for (let i = -12; i <= 60; i++) { const t = i / 48, c = t < 0 ? V.p([...SK.HALS_A, 0], [...SK.HALS_TA, 0], t * 6) : t > 1 ? V.p([...SK.HALS_H, 0], [...SK.HALS_TH, 0], (t - 1) * 5) : bogen(t), e = Math.hypot(p[0] - c[0], p[1] - c[1]); if (e < d) { d = e; b = t; } }
  const l = L(p), starr = auf(1.4, .5, kopf(p)) * auf(28.2, 31.4, l[1] + .7 * (l[0] - 6)); b = Math.max(klemm(b) * .92, starr); const k = klemm(b) * 6, i = Math.min(5, Math.floor(k));
  if (k > 5.9 && l[0] > 6.6) { const dy = l[1] - spaltL(l[0]), u = seite === undefined ? dy < 0 : seite < 0; return [6, 7, kiefer(l[0], u, Math.abs(dy)) * auf(5.9, 6, k) * auf(28.8, 30.2, l[1] + .4 * (l[0] - 8))]; }
  return [i, i + 1, k - i];
}
const K = { SK, WINKEL, spalt, kiefer, feld, normal, rumpf, kopf, bein, lage, knochen, bogen, KISTE };

/* ==================== 2. Kopf: Auge, Schnabel, Mund, Lidring (alles im Kopfmaß, gitter setzt um) ==================== */
const HORN = S.horn || [150, 150, 140], SPITZ = S.spitz || [120, 112, 100], LIPPE = S.lippe || [48, 38, 38];
function auge(feld, normal) { const [x, y] = W([...(S.augenort || [8.05, 33.35]), 0]); let z = 6; while (feld([x, y, z]) > 0 && z > 0) z -= .01; const n = normal([x, y, z]), N = V.e([n[0] * .62 + .36, n[1] * .35 - .02, n[2]]), r = S.auge || .72; return { ort: [x, y, z + .12], n: N, m: V.p([x, y, z + .12], N, -.80 * r), r, iris: S.iris || [74, 46, 28], pupille: S.pupille || .6, ...S.augeextra }; }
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
  const VORN = 10.6, lippe = (x, unten) => { let z = 4.5; const y = spaltL(x); while (feld(W([x, y, z])) > 0 && z > .2) z -= .01; return mi(z, unten ? unB(x) : obB(x), auf(9.2, 10.1, x)); };
  for (const s of [1, -1]) { const H = 41, w = 11, P = [], m = [], kn = []; for (let i = 0; i < H; i++) { const e = i / (H - 1) * 2 - 1, u = e > 0, t = Math.abs(e), x = WK + (VORN - WK) * t ** 1.4, an = Math.PI / 2 * (1 + Math.sign(e) * auf(0, .9, x - WK)), y = spaltL(x), z = lippe(x, u), nn = V.e(V.mi(normal(W([x, y, z])), [0, 0, 1], auf(9.2, 10.1, x))), r = mi(.075, u ? .07 : .06, auf(0, .7, t)) * Math.sqrt(Math.max(.004, 1 - t ** 6)), auss = [Math.cos(an) * .12 - Math.sin(an), Math.cos(an), 0], A = V.e(V.p(auss, nn, -V.k(auss, nn))), c = V.p(V.p([x, y, z], nn, .05 * (1 - .6 * auf(8.8, 9.4, x))), A, r * .7);
      for (let j = 0; j < w; j++) { const a = 2 * Math.PI * j / (w - 1), p = V.p(V.p(c, A, r * Math.cos(a)), nn, r * .8 * Math.sin(a)); P.push([p[0], p[1], s * p[2]]); m.push([c[0], c[1], s * c[2]]); kn.push(6 + kiefer(x, u)); } } gitter(P, w, (p, i) => { const e = Math.abs(Math.floor(i / w) / (H - 1) * 2 - 1); return V.mi(LIPPE, HORN, auf(.35, .8, e)); }, kn, i => m[i]); }
  for (const u of [false, true]) { const H = 26, w = 13, P = [], m = [], kn = [], hinten = 6.8, vorn = SX(.93); for (let i = 0; i < H; i++) { const x = mi(hinten, vorn, i / (H - 1)), y = x > SB.x ? kante(tvon(x)) : spaltL(x), z = x < WK ? lippe(WK, u) * Math.sqrt(klemm((x - hinten) / (WK - hinten))) : x > VORN ? (u ? unB(x) : obB(x)) * .94 : lippe(x, u) * .985;
      for (let j = 0; j < w; j++) { const q = j / (w - 1) * 2 - 1, wo = .28 * (1 - q * q) * auf(hinten, 8.1, x) * (u ? mi(1, .12, auf(8.3, 9.2, x)) : 1) * auf(vorn, 10.5, x); P.push([x, y + (u ? -.8 * wo : wo), z * q]); m.push([x, y + (u ? -3 : 3), 0]); { const xi = x - .8 * (1 - q * q); kn.push(6 + (xi < WK ? .5 : kiefer(xi, u))); } } }
    gitter(P, w, p => V.mi([52, 30, 30], S.rachen || [118, 74, 72], auf(8.0, 9.4, p[0]) * auf(13, 11, p[0])), kn, i => [P[i][0], P[i][1] + (u ? -6 : 6) - (u ? -3 : 3), 0]); }
  /* Zunge */ { const H = 12, w = 9, P = [], m = []; for (let i = 0; i < H; i++) { const t = i / (H - 1), x = mi(8.4, Math.min(12.2, SB.x + SB.lang - .45), t), b = .3 * Math.sqrt(Math.max(0, 1 - t ** 5)) + .01, y = spaltL(x) - .12 * (1 - t) - .03; for (let j = 0; j < w; j++) { const a = Math.PI * j / (w - 1); P.push([x, y + .1 * Math.sin(a) - .03 * Math.sin(a) ** 6, b * Math.cos(a)]); m.push([x, y - .5, 0]); } } gitter(P, w, p => V.mi([70, 40, 40], S.zunge || [128, 88, 84], auf(8.4, 9.6, p[0])), 7, i => m[i]); }
  /* Lider: schmaler Hautring */
  const A = auge(feld, normal), f0 = A.r / 1.06; for (const s of [1, -1]) { const n = [A.n[0], A.n[1], s * A.n[2]], X = V.e(V.x([0, 1, 0], n)), Y = V.x(n, X), vs = Math.sign(X[0]), w = 12, H = 57, P = [], m = [], f = []; for (let i = 0; i < H; i++) { const a = 2 * Math.PI * i / (H - 1), si = Math.sin(a), co = Math.cos(a), o1 = auf(-.05, .6, si), d = V.m(V.p(V.m(X, co * .78), Y, si * mi(.74, .62, auf(-.2, .4, si)) - co * vs * .05), f0), rho = V.l(d), h = Math.sqrt(Math.max(.01, A.r ** 2 - rho ** 2)), c = [A.m[0], A.m[1], s * A.m[2]], e = V.e(d); for (let j = 0; j < w; j++) { const t = j / (w - 1), br = mi(.24, .20, o1) * f0 * (S.ringbreit || .8), k = klemm(t / .5), aus = t < .55 ? br * k / 1.1 : br * (1 + (t - .55) * 2.2), hoch = Math.max(h - .06, t < .1 ? 0 : .80 * A.r - .07) + .11 * Math.sin(Math.PI * .5 * Math.min(1, k * 1.6)); let p = V.p(V.p(c, e, rho + aus), n, hoch); if (t > .6) { let g = [p[0], p[1], Math.abs(p[2])]; for (let q = 0; q < 3; q++) g = V.p(g, normal(g), -feld(g) + .05); g[2] *= s; p = V.mi(p, g, auf(.7, 1.0, t)); } if (t > .1 && t < .7) { const g = [p[0], p[1], Math.abs(p[2])], d = .03 - feld(g); if (d > 0) { const q = V.p(g, normal(g), d); q[2] *= s; p = q; } } P.push(p); m.push(c); const ring = S.ring || [96, 74, 60]; f.push(t > .72 ? V.mi(ring, S.ringaussen || V.m(ring, .8), auf(.72, 1, t)) : t < .12 ? [18, 17, 19] : V.mi(ring, V.m(ring, .8), o1 * .6)); } } G(P, w, (p, i) => f[i], 6, i => m[i]); }
  /* Rose: körnige rote Wulst über dem Auge, liegt auf der Haut */
  if (S.rose) { const R = { farbe: [190, 30, 24], dick: .45, lang: 2.0, hoch: 1.25, ...S.rose }, o = L(A.ort), H = 41, w = 13; for (const s of [1, -1]) { const P = [], m = []; for (let i = 0; i < H; i++) { const t = i / (H - 1) * 2 - 1, x = o[0] + t * R.lang, y = o[1] + R.hoch - .35 * t * t * R.lang, breit = R.dick * Math.sqrt(Math.max(.02, 1 - t * t)); let z = 6; while (feld(W([x, y, z])) > 0 && z > 0) z -= .01; const c = W([x, y, z]), n = normal(c), hoch = V.e(V.p([0, 1, 0], n, -n[1])), quer = V.x(n, hoch);
      for (let j = 0; j < w; j++) { const a = 2 * Math.PI * j / (w - 1), korn = 1 + .22 * Math.sin(i * 2.3 + j * 2.9) * Math.sin(i * 1.1 - j * 1.7), p = V.p(V.p(c, hoch, Math.cos(a) * breit * KK * korn), n, (Math.sin(a) * .55 + .2) * breit * KK * korn); P.push([p[0], p[1], s * p[2]]); m.push([c[0], c[1], s * c[2]]); } }
    G(P, w, (p, i) => V.m(R.farbe, .8 + .3 * (((i * 7919) % 13) / 13)), 6, i => m[i]); } }
  return M;
}
const imSchnabel = l => { if (l[0] < 9.75) return false; const t = tvon(l[0]); return l[0] > 10.6 || l[1] < first(t) - .02 && l[1] > kinn(t) + .02 && Math.abs(l[2]) < halb(t) + .04; };
const kahl = (p, A) => { const l = L(p); return Math.hypot(p[0] - A.ort[0], p[1] - A.ort[1], Math.abs(p[2]) - A.ort[2]) < A.r * 1.06 || p[1] > KM[1] - 8 && imSchnabel(l) || l[0] > WK - .1 && Math.abs(l[1] - spaltL(l[0])) < .11; };

/* ==================== 3. Kleingefieder ==================== */
/* wo auf dem Vogel: u Lage auf der Achse (0 Schwanz, 8 Kopf), v 1 Rücken bis -1 Bauch, bein 0 bis 1 */
function wo(p, n) { const s = lage(p), x = p[0] - s.c[0], y = p[1] - s.c[1], b = x * s.n[0] + y * s.n[1], r = Math.hypot(b, p[2]) || 1, se = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, se), amBein = p[1] < SK.KNIE[1] + 1.4 ? auf(.6, .1, d) * auf(-.4, .4, rumpf(p)) : 0, l = L(p); return { u: s.u, v: b / r, bein: amBein, t, kopf: auf(1.1, .2, kopf(p)) * auf(29.5, 31, l[1] + .3 * (l[0] - 6)), s, l }; }
const SCHN = W([9.8, 32.7, 0]);
const nackt = (p, A) => { if (!S.nackt || kopf(p) > 1.0) return 0; return S.nackt({ x: (p[0] - A.ort[0]) / KK, y: (p[1] - A.ort[1]) / KK, q: Math.abs(p[2]) / KK }); };
const laenge = (p, n, A) => { if (nackt(p, A) > .5) return .34 * KK; const w = wo(p, n), l = w.l, schn = Math.hypot(p[0] - SCHN[0], p[1] - SCHN[1], p[2]); let Le = linear([[0, 2.6], [1.5, 2.7], [3, 2.45], [4.5, 2.25], [5.5, 1.85], [6.4, 1.35], [7.2, 1.05], [8, .95]], w.u); Le = mi(Le, linear([[0, .34], [1.6, .46], [3, .72], [4.4, 1.0], [8, 1.45]], schn), w.kopf); Le = mi(Le, mi(2.4, 1.3, w.t), w.bein); Le *= 1 + .25 * auf(.5, 1.3, spaltL(l[0]) - l[1]) * auf(30, 30.8, l[1]) * auf(7.0, 8.0, l[0]); Le = mi(Le, Math.min(Le, .5), auf(8.1, 8.9, l[0]) * auf(.1, .4, spaltL(l[0]) - l[1]) * auf(27.5, 28.5, l[1])); const a = Math.hypot(p[0] - A.ort[0], p[1] - A.ort[1], Math.abs(p[2]) - A.ort[2]); return mi(Math.min(Le, .36), Le, auf(1, 2.1, a)); };
const abstand = p => p[1] < SK.KNIE[1] - 2.5 && p[0] > -6 && bein(p, p[2] < 0 ? -1 : 1)[0] < .4 ? .21 : mi(.262, .162, auf(30, 32, L(p)[1]));
function strich(p, n, A) {
  const w = wo(p, n), s = w.s, l = w.l; let d = V.m(s.t, -1); if (w.kopf > 0) { const q = W([10.6, 32.7, 0]), x = V.e([p[0] - q[0], p[1] - q[1], p[2]]); d = V.e(V.mi(d, V.p(x, [-.1, -.25, 0]), w.kopf)); }
  if (w.v < 0 && w.u > 1.5) d = V.p(d, [0, -.25, 0]); if (w.bein > 0) { const se = Math.sign(p[2] || 1); d = V.mi(d, V.e(V.p([SK.FERSE[0], SK.FERSE[1], SK.FERSE[2] * se], [SK.KNIE[0], SK.KNIE[1], SK.KNIE[2] * se], -1)), w.bein); d = V.p(d, [-.1, -.7, 0], w.bein * auf(.1, .8, w.t)); }
  const e = [p[0] - A.ort[0], p[1] - A.ort[1], p[2] - Math.sign(p[2] || 1) * A.ort[2]], le = V.l(e); d = V.p(V.e(d), V.e(e), .8 * auf(2.0, .9, le) * auf(.75, .1, e[1] / le)); d = V.e(V.p(d, n, -V.k(d, n)));
  const dy = l[1] - spaltL(l[0]); if (l[0] > WK - .5 && l[0] < 9.8 && Math.abs(dy) < 1.0) { const weg = V.p([0, Math.sign(dy), 0], n, -n[1] * Math.sign(dy)), e2 = V.e(weg), hin = V.k(d, e2); if (hin < .12) d = V.p(d, e2, (.12 - hin) * auf(1.0, .35, Math.abs(dy))); }
  return V.e(d);
}
function farbe(p, n, A, zz) {
  const w = wo(p, n), r = rausch(p[0] * .8 + 9, p[1] * .8, p[2] * .8 + 40), z = zz(), el = [(p[0] - A.ort[0]) / KK, (p[1] - A.ort[1]) / KK];
  if (nackt(p, A) > .5) return { ...S.kopffarbe({ x: el[0], y: el[1], z, r, l: w.l, q: Math.abs(p[2]) / KK, zz }), breit: .62, franse: 0, heb: .35, typ: 0, randb: 0, kehle: 0 };
  if (w.kopf > .5) return S.kopffarbe({ x: el[0], y: el[1], z, r, l: w.l, q: Math.abs(p[2]) / KK, zz });
  const nk = auf(SK.HALS_A[1] + 1.5, SK.HALS_A[1] + 6, p[1]) * auf(-.35, .25, w.v); if (nk > 0 && rausch(p[0] * 4 + 5, p[1] * 4, p[2] * 4) < nk * 1.2 - .1) return { ...S.kopffarbe({ x: el[0], y: el[1], z, r, l: w.l, q: Math.abs(p[2]) / KK, zz }), breit: .36, franse: .7, kehle: 0 };
  if (w.bein > .45) return S.hose({ z, r, t: w.t, zz });
  if (w.v < -.25 && w.u < 1.7) return S.steiss({ z, r });
  if (w.v > .30 - .12 * auf(5, 7, w.u)) return S.ruecken({ p, u: w.u, v: w.v, z, r, zz });
  return S.unten({ p, L: laenge(p, n, A), u: w.u, v: w.v, z, r, zz, h: w.u + (r - .5) * 1.1 - .35 * w.v, mitte: auf(.2, -.55, w.v) });
}
/* Von Hand gesetzte Reihen: Unterschwanzdecken, Oberschwanzdecken, Kopfschmuck und die Lagen der Art */
function reihen(feld, normal) {
  const R = [], T = V.e([...SR, 0]), O = [-T[1], T[0], 0], haft = p => { for (let i = 0; i < 6; i++) p = V.p(p, normal(p), -feld(p) * .8); return p; };
  const auflege = (p, d, Le, f, hoch = .05) => { p = haft(p); const n0 = normal(p); d = V.e(d); d = V.e(V.p(d, n0, -V.k(d, n0))); const n = V.e(V.p(n0, d, .0)); R.push([V.p(p, n, hoch), { d, n, L: Le, fall: .08, f }]); };
  const seite = (x, y, s) => { let z = 12; while (feld([x, y, z]) > 0 && z > 0) z -= .05; return [x, y, s * z]; };
  let k = 0; const z1 = () => (++k * .6180339) % 1;
  /* Schwanzdecken: liegen in der Tangente der Haut, laufen hinten über die Schwanzwurzel aus */
  const SE = SK.SCHWANZ, rest = (x, y, z, Le, spreiz, f) => { const p = haft([x, y, z]), n0 = normal(p); let d = V.e(V.p(T, [0, 0, 1], z * spreiz)); d = V.e(V.p(d, n0, -V.k(d, n0) * .85)); const n = V.e(V.p(n0, d, -V.k(n0, d))); R.push([V.p(p, n, .1), { d, n, L: Le, fall: .06, f }]); };
  for (let r = 0; r < 5; r++) for (let i = 0; i < 9; i++) { const z = (i - 4.25 + (r % 2) * .5) * .5; rest(SE[0] + .4 + r * .9, SE[1] - 3.2 - r * .5, z * BR * (1 + r * .1), 3.6 - r * .2, .05, S.steiss({ z: z1(), r: z1() })); }
  for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) { const z = (i - 4 + (r % 2) * .5) * .5; rest(SE[0] + 1.0 + r * 1.2, SE[1] + 1.4 + r * .75, z * BR * (1 + r * .15), (S.buerzellang || 3.8) - r * .4, .05, S.buerzel({ z: z1() })); }
  const oben = (l, d, Le, f) => { const p = W(l), dw = V.e(d), n0 = normal(p), n = V.e(V.p(n0, dw, -V.k(n0, dw))); R.push([haft(p), { d: dw, n, L: Le * KK, fall: .02, f }]); };
  if (S.schopf) { const C = { x: 4.4, y: 36.0, z: 1.4, L: 2.6, n: 14, richtung: [-1, .2, .1], beide: true, ...S.schopf }; for (const s of C.beide ? [1, -1] : [1]) for (let i = 0; i < C.n; i++) { const a = z1(), b = z1(), c = z1(); oben([C.x + (a - .5) * 1.3, C.y + (b - .5) * .5, C.beide ? s * (C.z + (c - .5) * .5) : (c - .5) * C.z * 2], [C.richtung[0], C.richtung[1] + (b - .5) * .25, C.beide ? s * C.richtung[2] : (c - .5) * .3], C.L * (.7 + .5 * a), C.farbe({ z: c })); } }
  if (S.bart) { const C = { L: 3, n: 60, ...S.bart }; for (let i = 0; i < C.n; i++) { const a = (i * .7548) % 1, b = (i * .5698) % 1, c = (i * .3247 + .1) % 1; oben([7.0 + a * 2.0, 30.6 - b * .7, (c - .5) * 2.4], [.55 - .5 * b, -1, (c - .5) * .4], C.L * (.6 + .5 * a) , C.farbe({ z: b })); } }
  if (S.lagen) S.lagen({ lege: auflege, seite, z: z1, feld, normal, W, haft });
  return R;
}

/* ==================== 4. Flügel und Schwanz ==================== */
const FR = S.flrichtung || [-.952, -.305], ACHSE0 = S.bug || [7.6, 23.2], AD = FR, AN = [FR[1], -FR[0]], FZ = S.flz || .60;
/* Die Hülle des angelegten Flügels wird am Rumpf abgetastet, so liegt er bei jeder Fülle als Deckfederfläche an */
const HM = [], HH = [], HB = [];
for (const u of [-5, -3, -1, 1, 3, 5, 8, 11, 14, 17, 20, 23, 26, 30, 36]) {
  const p = [ACHSE0[0] + AD[0] * u * FZ / .6, ACHSE0[1] + AD[1] * u * FZ / .6], w = y => [p[0] + AN[0] * y, p[1] + AN[1] * y, 0];
  let m = 0, d = 1e9; for (let y = -10; y <= 10; y += .25) { const e = rumpf(w(y)); if (e < d) { d = e; m = y; } }
  let o = m, unt = m; while (o < 14 && rumpf(w(o)) < 0) o += .1; while (unt > -14 && rumpf(w(unt)) < 0) unt -= .1;
  const c = (o + unt) / 2, H = Math.max(.8, (o - unt) / 2); let z = 0; const q = w(c); while (z < 12 && rumpf([q[0], q[1], z]) < 0) z += .1;
  const uu = u * FZ / .6; HM.push([uu, c + H * (S.flsitz ?? .30)]); HH.push([uu, H * (S.flhoch || .68) + .2]); HB.push([uu, Math.max(.9, z) + .15]);
}
const { quer } = Greif3d.huellen({ ACHSE0, AD, AN, HM, HH, HB }), tafel = Greif3d.tafel;
const HANDG = [-2, 19], SPITZE = [.2, 27], PLF = S.hand || 1, TF = S.fltief || 1.12;
const FEDERN = (() => {
  const F = [], neu = (g, i, f, z, o, Be, extra = {}) => F.push({ g, i, f, z, o, B: Be, ...extra });
  const arm = f => { const T = [[-.6, 19.1], [1.4, 14.4], [3.0, 9.3], [3.6, 5], [3.4, .8]], u = f * 4, i = Math.min(3, Math.floor(u)), t = u - i; return [mi(T[i][0], T[i + 1][0], t), mi(T[i][1], T[i + 1][1], t)]; }, vorn = Y => Y < 19 ? mi(-1.6, -3.0, auf(0, 12, Y)) : mi(-3.0, -.2, (Y - 19) / 9);
  /* runde Hand mit gefingerten äußeren Schwingen */
  const PL = S.hand10 || [20, 21, 22.5, 23.5, 24.5, 25, 24.2, 22.5, 20, 15.5], PW = [9, 13.5, 19, 25.5, 33, 41, 49.5, 58, 67, 76], FI = S.finger ?? 6;
  for (let i = 0; i < 10; i++) { const f = i / 9, zt = (S.zu10 || [25.5, 27.0, 28.4, 29.8, 31.0, 32.2, 33.2, 33.8, 33.6, 31.0])[i] * FZ; neu(0, i, f, { a: [mi(9, 6, f), mi(-1.9, -3.4, f)], b: [zt, quer(zt, mi(.85, .25, f))], h: .02 + .02 * f }, { p: [mi(HANDG[0] + 1.0, SPITZE[0], f), mi(HANDG[1] + .9, SPITZE[1], Math.pow(f, .85))], w: PW[i], L: PL[i] * PLF, h: -.035 * i }, i > 9 - FI ? 1.4 : 1.7, { finger: i > 9 - FI ? 1 : 0, weit: i > 9 - FI ? 1.5 : 1.42 }); }
  const NA = 13; for (let i = 0; i < NA; i++) { const f = i / (NA - 1), s = auf(.62, 1, f), zt = mi(21.5, 27.8, auf(0, .62, f)) * FZ - 5.0 * s + .3 * wuerfel(i, 1); neu(i > 9 ? 6 : 1, i, f, { a: [mi(5, 9.5, f), quer(8, mi(-.52, .85, f) + .2 * auf(.7, 1, f))], b: [zt, quer(zt, mi(-.72, 1.1, Math.pow(f, .9)) + .28 * auf(.72, 1, f))], h: .14 + .011 * i }, { p: arm(f), w: mi(9, -6, f), L: (mi(18.6, 18.0, f) - 5.0 * s + .6 * Math.sin(Math.PI * f)) * TF, h: .02 + .03 * i }, i > 9 ? 1.75 : 1.65); }
  for (let i = 0; i < 10; i++) { const f = i / 9; neu(2, i, f, { a: [mi(4.6, 3.4, f), mi(-2.6, -3.7, f)], b: [mi(14.5, 12.8, f) * FZ, mi(-2.7, -3.5, f)], h: .28 }, { p: [mi(HANDG[0] + .3, SPITZE[0] - .4, f), mi(HANDG[1] + .6, SPITZE[1] - .4, f)], w: mi(14, 78, Math.pow(f, 1.1)), L: mi(7.0, 6.6, f) * TF, h: .28 }, 1.05, { art: 1 }); }
  for (let i = 0; i < 3; i++) neu(5, i, i / 2, { a: [3.0, -2.8 - .1 * i], b: [10 - 1.7 * i, -3.3 - .1 * i], h: .34 + .05 * i }, { p: [-2.2, 19.6 + .3 * i], w: 60 + 7 * i, L: 6.2 - 1.1 * i, h: .4 + .06 * i }, .8);
  const reihe = (n, art, z0, z1, bo, L0, Be, vo, ho) => { for (let i = 0; i < n; i++) { const k = art * 17 + i, f = klemm((i + (art % 2) * .5) / (n - .5)), r = arm(f), x = mi(r[0], vorn(r[1]), vo), L1 = L0 * (1 + .08 * wuerfel(k, 2)), zt = (mi(z0, z1, f) + bo * Math.sin(Math.PI * f) + .36 * wuerfel(k, 3) + (art > 3 ? 1.3 * Math.pow(1 - f, 3) : 0)) * FZ, a = mi(-.60, .86, f) + .035 * wuerfel(k, 4); neu(2, i, f, { a: [zt - L1, quer(Math.max(1, zt - L1), a * .98)], b: [zt, quer(Math.max(1, zt), a)], h: .28 + .05 * (art - 2) }, { p: [x, mi(r[1], r[1] * 1.03, vo)], w: mi(10, -6, f) + 3 * wuerfel(k, 5), L: L0 * mi(1, .84, auf(.7, 1, f)) * (1 + .05 * wuerfel(k, 6)) * TF, h: ho + .012 * i }, Be * (1 + .12 * wuerfel(k, 7)), { art, weit: 1.9 - .06 * art }); } };
  reihe(11, 2, 17.4, 23.4, .6, 8.2, .86, .08, .46);
  reihe(9, 3, 12.0, 16.4, .7, 6.0, 1.0, .30, .60);
  reihe(8, 4, 9.4, 12.9, .65, 4.8, 1.02, .46, .66); reihe(8, 5, 7.1, 9.9, .55, 4.2, .98, .585, .61); reihe(8, 6, 5.1, 7.3, .45, 3.7, .92, .71, .56); reihe(8, 7, 3.5, 5.0, .4, 3.2, .87, .835, .51); reihe(8, 8, 2.0, 2.9, .3, 2.8, .82, .96, .46);
  for (let r = 0; r < 5; r++) for (let i = 0; i < 14; i++) { const f = i / 13, a = arm(f), x = mi(a[0], vorn(a[1]), [.05, .28, .48, .68, .88][r]); neu(3, i, f, { a: [mi(5, 9, f), mi(-2.6, 3.4, f)], b: [mi(10, 14, f), mi(-2.6, 3.4, f)], h: .06 }, { p: [x, a[1]], w: mi(10, -6, f), L: [6.6, 5, 4.2, 3.8, 3.1][r] * TF, h: -.24 - .07 * r }, 1.25 - .07 * r, { art: r, unter: 1 }); }
  for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) { const f = i / 9; neu(3, i, f, { a: [mi(5, 4, f), mi(-2.6, -3.5, f)], b: [mi(12, 10, f), -3.1], h: .05 }, { p: [mi(HANDG[0] + .3 - r * .6, SPITZE[0] - .3 - r * .2, f), mi(HANDG[1] + .5, SPITZE[1] - .3, f)], w: mi(14, 78, Math.pow(f, 1.1)), L: mi([6.6, 4.6, 3.0][r], [5.4, 3.7, 2.6][r], f) * TF, h: -.42 - .07 * r }, 1.1, { art: 5 + r, unter: 1 }); }
  return F;
})();
const SCHULTER = (() => { const Sc = []; for (let r = 0; r < 7; r++) for (let i = 0; i < 4; i++) { const k = r * 11 + i, f = (i + (r % 2) * .5) / 3.5, zt = [3.1, 5.2, 7.5, 9.9, 12.4, 15.1, 17.8][r] * FZ - f * [.2, .4, .65, 1.0, 1.5, 2.0, 2.4][r] + .45 * wuerfel(k, 11), Le = [4.0, 4.5, 5.0, 5.7, 6.5, 7.3, 8.0][r] * (1 + .06 * wuerfel(k, 12)), a = mi(1.50, .56, f) + .04 * wuerfel(k, 13); Sc.push({ a: [zt - Le, quer(Math.max(0, zt - Le), a + .03)], b: [zt, quer(Math.max(0, zt), a - .02)], h: [.42, .62, .72, .76, .76, .74, .7][r], B: [.9, 1.0, 1.1, 1.18, 1.25, 1.28, 1.25][r] * (1 + .08 * wuerfel(k, 14)), r, i }); } return Sc; })();
const BUERZEL = [];
/* Schwanz nach S.schwanzform. Paare von innen (k 0, liegt oben) nach außen; w Spreizung zu und gefächert, sw seitliche Krümmung */
const FORMEN = { kurz: { paare: 8, stufe: .08, faecher: 50, B: 2.1 }, stufen: { paare: 8, stufe: .74, faecher: 26, B: 1.5 }, faecher: { paare: 9, stufe: .06, faecher: 82, B: 2.3 }, leier: { paare: 9, stufe: 0, faecher: 64, B: 1.8 } };
const SF = S.schwanzform || "kurz", SFF = FORMEN[SF], PA = S.paare || SFF.paare, SL = S.schwanz || 13, SCHWANZ = { richtung: [...SR, 0], oben: [-SR[1] * Math.sign(SR[0]), -SR[0] * Math.sign(SR[0]), 0], federn: [...Array(PA * 2)].map((_, i) => { const s = i % 2 ? 1 : -1, k = Math.floor(i / 2), f = (k + .5) / PA, q = k / (PA - 1);
  const stufe = S.stufe ?? SFF.stufe, L = SF === "stufen" ? SL * (1 - stufe * Math.pow(q, .62)) : SF === "leier" ? SL * (.62 + .38 * auf(.45, 1, q)) : SL * (1 - stufe * q * q), lei = SF === "leier" ? (S.leier ?? .45) * auf(.5, 1, q) : 0;
  return { s, k, w: [s * f * (SF === "stufen" ? 1.6 : SF === "kurz" ? 16 : 6), s * f * (S.faecher || SFF.faecher)], z: s * f * (SF === "stufen" ? .7 : 1.5), dach: [s * f * (SF === "stufen" ? 2.6 : .8), s * f * .12], hoch: [(SF === "stufen" ? 2.9 - k * .46 : SF === "kurz" ? 1.3 - k * .3 : .7 - k * .1) - (s > 0 ? .04 : 0), .5 - k * .07 - (s > 0 ? .04 : 0)], L, B: (S.schwanzbreit || SFF.B) * (SF === "stufen" ? 1 - .3 * q : 1), bi: SF === "stufen" ? -.012 : SF === "kurz" ? -.006 : -.02, zz: (i * .37 + .2) % 1, sw: SF === "leier" ? .006 - lei : .006 }; }) };

/* Kurze runde Flügel: die offene Lage in der Spannweite stauchen (angelegt bleibt alles) */
function kurz(fl) { const KY = ((S.spann || 36) - 5 * BR) / 44, KL = KY * 1.06;
  for (const f of fl.FEDERN) { const o = f.o; o.p = [o.p[0] * Math.min(1, KY * 1.3), o.p[1] * KY]; o.L *= f.g === 0 || o.p[1] > 19.8 * KY ? KL : Math.min(1.05, KY * 1.4); if (f.g === 0) f.B *= 1.12; }
  const p = fl.p; p.hand = [p.hand[0], p.hand[1] * KY]; p.knick = p.knick.map(y => y * KY); p.hd *= KY; p.wink = [12 * KY, 25 * KY]; p.wende = [10 * KY, 22 * KY]; p.twist = 26 * KY; p.faltX = [2.2 * KY, 2.5 * KY]; return fl; }

/* ==================== 6. Beine, Rumpfform im Flug, Verhalten ==================== */
const bf = S.fuss || 1, ZF = S.zehenfedern || 0, LR = S.lauf || .70;
const BEIN = { farbe: S.beinfarbe || [128, 118, 104], kralle: S.kralle || [62, 52, 44], knie: LR * 1.15, lauf: [LR, .12, .18], sohle: .36 + .3 * ZF,
  zehen: [[.52, 3.5 * bf], [0, 4.6 * bf], [-.52, 3.4 * bf]], zehR: [(.44 + .36 * ZF) * bf, (.28 + .3 * ZF) * bf, .07], hinten: [1.3 * bf, 1.0 * bf], krallen: [.8 * bf, .95 * bf, .8 * bf], krallR: [.2 * bf, .03], befiedert: S.befiedert || null };
const FORM = { schmal: [[.92, .86, .86], [.89, .76, .82], [.86, .71, .80], [.84, .69, .80], [.84, .70, .80], [.84, .73, .80], [.88, .82, .84], [.96, .93, .89], [1, 1, .96]], beuge: [0, 0, 0, .04, .12, .30, .45, .35, 0], knieFlug: [3.0, 2.4, .35], laufFlug: .40 };
/* Hühnervögel: Burrflug mit sehr schnellen flachen Schlägen und Gleiten auf gewölbten Flügeln, am Boden picken, sichern, rufen (Satz „huhn“) */
const vhm = (a, b) => { const r = { ...a }; for (const n in b) r[n] = b[n] && typeof b[n] === "object" && !Array.isArray(b[n]) ? vhm(a[n] || {}, b[n]) : b[n]; return r; };
const VH = vhm({
  schlag: 9.5, schlagAbflug: 10.5, schlagRuettel: 10, bremsschlag: 8.5, nick: -.34, V: 950, V2: 880, R: 1150, anstieg: 25, ruettel: { anteil: 0 }, duck: .5,
  flug: { hub: [-.04, .06, .22], amp: [.40, .52, .40], hand: -.22, dreh: [.02, .18], pfeil: [.02, .06], last: [.14, .10], faecher: [.45, .25, .9], bob: .5, kopf: [3.6, -5.6, -.12] },
  flugfuss: [[-9.0, 2.6, 2.0], [6.0, -8.4, 2.8]], beinMax: 10.5, bein: { rast: [1.0, 5.5, .8, .95, .55], streck: [-7.4, 2.4, -.9, .55, 1.15] },
  rufen: { offen: .46, takt: .7, n: 3, kehle: .5, kn: .12 }, schwirr: 1,
  /* Gehen: Schrittlänge in Bauplan-cm, Sekunden je Schritt, Fußhub, Kopfrucken 0 bis 1, größte Strecke */
  gang: { schritt: 7, dauer: .34, hub: 2.2, ruck: .8, max: 60 },
  putz: { brust: { kd: .25, kn: -1.6, kr: .10, hv: 2.2, hh: -4.0, hs: .4, plust: .24, nick: .02 }, schulter: { kd: 1.75, kn: -.9, kr: .10, hv: -1.2, hh: -3.4, hs: 2.2, plust: .15, nick: .02 }, ruecken: { kd: 2.65, kn: -.65, kr: 0, hv: -2.2, hh: -3.0, hs: 1.4, plust: .2, nick: 0 }, fluegel: { kd: 1.68, kn: -1.05, kr: .26, hv: -1.1, hh: -4.2, hs: 3.0, plust: .15, nick: 0, roll: .03, fl: .34 } },
  satz: "huhn"
}, S.vh || {});
const FF = VH.flugfuss[0], HU = SK.HUEFTE, FLUG = { flug: 1, nick: VH.nick, schlank: 1, fl: 1, fr: 1, al: .12, ar: .12, hl: .10, hr: .10, pl: .06, pr: .06, last: .08, faecher: .42, hv: VH.flug.kopf[0], hh: VH.flug.kopf[1], fuss: [1, -1].map(q => [HU[0] + FF[0], HU[1] + FF[1], FF[2] * q, 0, .8, 2.6]), bodenlos: true };
const WT = S.spann || 36, MY = 17, FLUGBILDER = { unten: [90, -78, [-2, MY, 0], WT * .98, FLUG], oben: [90, 78, [-2, MY, 0], WT * .98, FLUG], flug: [35, -16, [-2, MY, 0], WT * .98, FLUG], flugs: [0, 4, [-3, MY, 0], 27, FLUG], flugv: [90, 2, [0, MY + 2, 0], WT * .98, FLUG], foben: [85, 50, [4, MY, 0], 24, FLUG] };
const KV = W([8.2, 32.8, 0]), SV = [-2, 19, 0], PF = { flug: 1, nick: VH.nick, schlank: 1, fl: 1, fr: 1, hv: VH.flug.kopf[0], hh: VH.flug.kopf[1], fuss: FLUG.fuss, bodenlos: true }, BP = VH.putz.brust, BPH = { kd: -BP.kd, kn: BP.kn, hv: BP.hv, hh: BP.hh, hs: BP.hs, lid: .1 }, KX = KM[0] + 3, KY = 24;
const SE = SK.SCHWANZ, hinten = SE[0] + SR[0] * SL - .6, oben = KM[1] + 3.6 * KK + (S.haube || 0);
return {
  saat: 20261301 + (S.saat || 0),
  app: { bau: "greif", box: [[hinten, W([SB.x + SB.lang, 32, 0])[0] + .5], [-.8, oben]], mitte: [0, 16, 0], stand: [SK.FUSS[0], 0, SK.FUSS[2]], spann: WT, schwanz: SL, wesen: { gleiten: S.gleiten ?? .45, gewichte: S.gewichte || {} } },
  K, auge, schnabel, kahl, GF: { laenge, abstand, strich, farbe, reihen },
  haut: { h: .36, tief: p => -.14 - .3 * auf(16, 21, p[1]) * auf(KM[1] - 1, KM[1] - 3.5, p[1]) },
  mund: { yMin: W([0, 29.2, 0])[1], innen: (x, y, z) => { const l = L([x, y, z]), t = tvon(l[0]); return l[0] >= 9.75 && l[1] < first(t) - .1 && l[1] > kinn(t) + .1 && Math.abs(l[2]) < halb(t); }, kehlAb: W([7, 0, 0])[0] },
  fl: kurz({ ACHSE0, AD, AN, HM, HH, HB, FEDERN, SCHULTER, BUERZEL, p: { schulter: [1.8, -.5, 5.0 * BR], hand: HANDG, knick: [17, 20], hd: 19.3 } }),
  sw: SCHWANZ, bein: BEIN, form: FORM, vh: VH, haken: {},
  schatten: { r: [32, 64], mitte: [[-3, 14], [0, 18]] }, kopfExtra: {},
  ansichten: { ...FLUGBILDER, rumpf: [0, 3, [-12, 17, 0], 11, {}], seite: [0, 3, SV, 27, {}], links: [180, 3, SV, 27, {}], schraeg: [38, 6, SV, 27, { kd: -.2 }], vorn: [90, 4, [0, 16, 0], 24, {}], hinten: [-90, 10, [-4, 15, 0], 24, {}], schulter: [-38, 12, SV, 27, { kd: .9 }], brust: [50, 3, [6, 20, 0], 10, {}], beine: [35, 5, [0, 6, 0], 8, {}], ruecken: [-20, 50, SV, 24, {}],
    kopf: [0, 2, [KV[0], KV[1], 0], 7.5, {}], kopf3: [40, 3, [KV[0], KV[1], 0], 7.5, {}], kopfv: [82, 2, [KV[0], KV[1], 0], 7.5, {}], kopfo: [30, 45, [KV[0], KV[1], 0], 8, {}], kinn: [75, -40, [KV[0], KV[1], 0], 7.5, {}], offen: [40, 3, [KV[0], KV[1], 0], 7.5, { schnabel: .4, kehle: .3 }],
    fkopfs: [0, 0, [KX, KY, 0], 9, PF], fkopfo: [70, 40, [KX, KY, 0], 9, PF], fkopfu: [80, -25, [KX, KY, 0], 9, PF], brustputz: [40, 4, [9, 22, 0], 11, BPH], brustputzv: [75, 12, [9, 22, 0], 11, BPH], ...S.ansichten }
};
};
module.exports.HUHN_GLSL = HUHN_GLSL;

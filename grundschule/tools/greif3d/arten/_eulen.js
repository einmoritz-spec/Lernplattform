/* Gemeinsames der Eulen, keine eigene Art. Eine Art-Datei nennt nur ihre Abweichungen: eulen({ … }, kleid), Vorbild waldkauz.js. Alle Werte haben als Grundwert den Waldkauz (in Klammern).
   Maße in Bauplan-cm (Vogel 54 lang, aufrecht sitzend rund 33 hoch), Blick +x, oben +y, rechte Seite +z, Boden y = 0. „Kopfmaß“: Mitte des Kopfs 0/0/0, x nach vorn, y nach oben, z zur Seite, wird mit S.kopf an kopfmitte gesetzt.
   Was eine Art angeben kann (S):
     Körper   schlank (1, kleiner = schlanker, wirkt auf den Umfang des Rumpfs), achse (8 Punkte [x, y, oben, unten, seitlich]), sk (einzelne Gelenke), schwanzrichtung ([-.55, -.835])
     Kopf     kopf (1 Größe), kopfmitte ([3.0, 23.2]), kopfform { tief 7.2, hoch 7.2, breit 8.3 (Halbmesser), scheitel 9 (Höhe, ab der der Scheitel flach ist, Steinkauz etwa 5.4), wange .55 (Fülle unten), flach 6.0 (wie weit das Gesicht vor der Mitte liegt), woelb .046 (Gesicht seitlich nach hinten gewölbt), rand .35 (Randwulst), grat .55 (Steg zwischen den Augen), mulde .6 }
     Schleier schleier { mitte .8 (Höhe), umriss [[Grad von oben, Halbmesser], …] (0 oben, 90 seitlich, 180 unten; Herzgesicht: oben eingekerbt, unten spitz), farben [a, b], ringe .25 (feine Kreise), auge (Farbe um das Auge), augeweit .5, augestark .6, rand (Farbe), randbreit .03, saum (heller Ring davor), saumstark .6, bart (Farbe unter dem Schnabel), borste [a, b] }
     Striche  striche [[Punkte [z, y, halbe Breite], Farbe, Stärke, Vorrang im Schleier], …]: helle Bögen, Brauen, Stirnstreif, in der Ansicht von vorn, auch über den Schleier hinaus
     Auge     auge (1.42 Halbmesser), augenort ([1.0, 2.75] y, z), augenrichtung ([.87, .02, .46]), iris, pupille (.8), rund (0, 1 = kreisrund offen, die Iris füllt das Auge bis zum Lidrand, nötig für alle hellen Augen), ring (Lidhaut), augevor (.32, wie weit das Auge bei rund aus dem Gesicht steht), lidrand (.075, Breite des schwarzen Rands bei rund), augeextra
     Schnabel schnabelform { gross 1, laenge 1 }, horn, spitz, borsten (2.0 Länge, 0 keine)
     Ohren    ohren { laenge 6, ort [1.5, 5.6, 3.6], richtung [-.1, .93, .35], breit 1 (Wurzel), tiefe .62 (Dicke von vorn nach hinten zur Breite), quer [-.5, 0, .87] (Verlauf der Wurzel), zahl 9 und dichte 1 (neun Federn je Zahl), spitz .55 (0 stumpf, 1 spitz), saum .2, farben [Mitte, Rand] }, ohne Angabe keine
     Flügel   flz (.90 Länge angelegt), fluegel (1 Länge offen; halbe Spannweite rund 67 * fluegel), tief (1 Flügeltiefe), hand10 (zehn Längen offen), finger (4)
     Schwanz  schwanz (15 Länge), schwanzbreit (1.75), stufe (.10), faecher (52 Grad)
     Beine    fuss (1 Größe), beinfarbe (Zehen), laufhoch (0, hebt den ganzen Körper für langbeinige Arten), befiedert { … } oder null (nackte Läufe)
     Farben   scheitel, ruecken, unten, hose, steiss, buerzel: Funktionen mit { u, v, z (Zufall), r (Fleckenrauschen), zz (neuer Zufall), p, x, y, q } → { c, rand, randb, typ, mc, w (bei Strichfedern: größer = schmaler Strich, 1 breit, 3 dünn), franse, breit, heb, kehle }
              u Lage auf der Achse: 0 Schwanzansatz, 2 bis 4 Bauch, 5 bis 7 Brust und Hals. v 1 Rücken bis -1 Bauch
     Muster   tarn { dunkel, braun, hell, weiss, unten (Farben sRGB), baender [Hand, Arm, Schwanz], flecken 1 (helle Schulterflecken), unterband .8 } für die großen Federn, oder ein ganzes glsl
     Verhalten vh, gewichte, gleiten */
"use strict";
const { klemm, mi, auf, V, kurve, tafel: linear, rausch } = require("../rechnen.js"), B = require("../bau.js"), { kugel, kegel, weich, wuerfel } = B;
require("../../../js/greif3d.js");
const lin = c => c.map(x => { x /= 255; return x * x * (x * .305306 + .682171) + x * .0125229; });
/* Abstand zu einem Streckenzug [[z, y, halbe Breite], …], 0 auf der Linie, 1 am Rand */
const strecke = (P, z, y) => { let e = 9; for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], dz = b[0] - a[0], dy = b[1] - a[1], t = klemm(((z - a[0]) * dz + (y - a[1]) * dy) / (dz * dz + dy * dy)); e = Math.min(e, Math.hypot(z - a[0] - t * dz, y - a[1] - t * dy) / mi(a[2], b[2], t)); } return e; };
const eulen = (S, kleid) => {
const BR = S.schlank || 1, KK = S.kopf || 1, HO = S.laufhoch || 0, KM = S.kopfmitte || [3.0, 23.2 + HO], KF = { tief: 7.2, hoch: 7.2, breit: 8.3, scheitel: 9, wange: .55, flach: 6.0, woelb: .046, rand: .35, grat: .55, mulde: .6, ...S.kopfform };
const W = l => [KM[0] + KK * l[0], KM[1] + KK * l[1], KK * l[2]], L = p => [(p[0] - KM[0]) / KK, (p[1] - KM[1]) / KK, p[2] / KK];
const SL = { mitte: .8, umriss: [[0, 4.8], [18, 5.6], [38, 6.25], [65, 6.7], [95, 6.8], [125, 6.45], [150, 5.8], [180, 5.3]], farben: [[172, 130, 92], [203, 166, 124]], ringe: .25, auge: [120, 84, 56], augeweit: .5, augestark: .6, rand: [66, 44, 31], randbreit: .03, saum: [206, 180, 142], saumstark: .6, bart: [142, 92, 58], borste: [[236, 229, 214], [206, 190, 166]], ...S.schleier };
/* so weit liegt das Gesicht vor dem des Waldkauzes, der Schnabel wandert mit (gemessen, sobald das Feld steht) */ let FX = 0;
const AO = S.augenort || [1.0, 2.75], AR = S.auge || 1.42;

/* ==================== 1. Körper ==================== */
const SR = V.e([...(S.schwanzrichtung || [-.55, -.835]), 0]).slice(0, 2);
const ACHSE = [...(S.achse || [[-7.2, 2.6, 1.9, 2.6, 3.0], [-5.9, 5.0, 3.5, 4.8, 5.4], [-4.2, 7.9, 5.3, 6.9, 7.2], [-2.2, 11.2, 6.8, 8.0, 8.6], [-.2, 14.5, 7.3, 8.1, 8.8], [1.4, 17.4, 7.4, 7.6, 8.7], [2.3, 19.7, 7.2, 6.9, 8.3], [2.7, 21.6, 6.8, 6.3, 8.0]]).map(a => [a[0], a[1] + HO, a[2] * BR, a[3] * BR, a[4] * BR]), [KM[0] - .1, KM[1] + .2, 5.6 * KK, 5.2 * KK, 6.4 * KK]];
/* Drehachse: Mitte des Halsrings, dann bleibt der Umriss beim Drehen überall gleich */
const DX = S.drehachse ?? KM[0] - 1.75 * KK, SK = { HUEFTE: [-2.2, 6.6 + HO], KNIE: [-.3, 5.6 + HO, 3.6 * BR], FERSE: [-2.0, 3.0 + HO * .55, 3.3 * BR], FUSS: [.6, .75, 3.0], HALS_A: [DX, KM[1] - 8.4 * KK], HALS_TA: [0, 1], HALS_H: [DX, KM[1] - 3.6 * KK], HALS_TH: [0, 1], SCHWANZ: [-6.8, 3.2 + HO], KIEFER: W([5.4 + FX, -1.6, 0]).slice(0, 2), SCHNABEL: W([7.2 + FX, -2.4, 0]).slice(0, 2), ACHSE: ACHSE.map(a => a.slice(0, 2)), ...S.sk };
const { lage, rumpf } = B.achse(ACHSE);
/* Lage im Gesicht: s 0 Mitte des Schleiers, 1 auf seinem Rand, darüber außerhalb */
const imSchleier = l => { const y = l[1] - SL.mitte, z = Math.abs(l[2]), w = Math.atan2(z, y) * 180 / Math.PI; return l[0] < .5 ? 3 : Math.hypot(y, z) / linear(SL.umriss, w); };
const wulst = (s, m, b) => Math.exp(-(((s - m) / b) ** 2));
/* Kopf: runder Schädel mit vollen Wangen, vorn das flache, seitlich nach hinten gewölbte Gesicht mit Mulden um die Augen, Steg dazwischen und Randwulst */
const gesicht = l => { const z = Math.abs(l[2]), y = l[1]; return KF.flach - KF.woelb * z * z - .030 * (y - .6) ** 2 + KF.grat * Math.exp(-((z / 1.0) ** 2)) * auf(5.2, 2.4, y) * auf(-4.6, -2.6, y) + .30 * Math.exp(-((z / 1.5) ** 2) - ((y + 1.9) / 1.5) ** 2) - KF.mulde * Math.exp(-(((z - AO[1]) / 1.9) ** 2) - ((y - AO[0]) / 1.9) ** 2); };
function kopf0(l) {
  let d = kugel(l, [0, 0, 0], [KF.tief, KF.hoch, KF.breit]); d = weich(d, kugel(l, [.2, -1.9, 0], [KF.tief * .93, 4.9, KF.breit * (.90 + .12 * KF.wange)]), 1.6);
  if (KF.scheitel < KF.hoch) d = -weich(-d, KF.scheitel - l[1], 1.6);
  d = -weich(-d, (gesicht(l) - l[0]) * .92, 1.1);
  if (l[0] > .5) d -= KF.rand * wulst(imSchleier(l), 1.0, .10) * auf(.5, 1.6, l[0]);
  return d;
}
const kopf = p => KK * kopf0(L(p));
const bein = (p, s) => kegel(p, [SK.KNIE[0] - .8, SK.KNIE[1] + .6, SK.KNIE[2] * s * .92], [SK.FERSE[0] + .5, SK.FERSE[1] - .3, SK.FERSE[2] * s], 3.1 * BR, 1.35);
const genau = p => { let d = rumpf(p); if (p[1] > KM[1] - 9 * KK) d = weich(d, kopf(p), 1.5); if (p[1] < SK.KNIE[1] + 5) for (const s of [1, -1]) d = weich(d, bein(p, s)[0], 1.5); return d; };
const KISTE = [[-11, 12.5], [-1.2, KM[1] + 8.6 * KK], [-10.4, 10.4]], { feld, normal } = B.feld(genau, KISTE, .26);
{ const vorn = (y, z) => { let x = 9.5; while (x > 3 && feld(W([x, y, z])) > 0) x -= .01; return x; }; FX = .6 * (vorn(-1.4, 0) - 6.76) + .4 * (vorn(-1.7, 1.5) - 6.27); if (Math.abs(FX) < .02) FX = 0; for (const [n, x, y] of [["KIEFER", 5.4, -1.6], ["SCHNABEL", 7.2, -2.4]]) if (!(S.sk && S.sk[n])) SK[n] = W([x + FX, y, 0]).slice(0, 2); }
/* Der Hals dreht um die gemessene Mitte des Umrisses, unten weiter hinten als oben: sonst schiebt sich beim weiten Drehen der breite Nacken als Kante über die Brust */
if (S.drehachse === undefined) for (const [n, l] of [["HALS_A", -9.6], ["HALS_H", -4.4]]) if (!(S.sk && S.sk[n])) { const y = KM[1] + l * KK, rand = r => { let d = 14; while (d > 0 && feld([DX + r * d, y, 0]) > 0) d -= .02; return DX + r * d; }; SK[n] = [(rand(1) + rand(-1)) / 2, y]; }
const bogen = B.bogen(SK);
/* Mundspalt im Kopfmaß: nur kurz, der Schnabel steckt in den Borsten */
const SG = { gross: 1, laenge: 1, ...S.schnabelform }, WK = 6.18 + FX, sy = y => -1.0 + (y + 1.0) * SG.laenge;
const ver = P => P.map(([x, y]) => [x + FX, sy(y)]), SPALT = ver([[6.72, -2.45], [6.58, -2.12], [6.4, -1.92], [6.18, -1.76], [5.0, -1.66]]);
const spaltL = x => { if (x >= SPALT[0][0]) return SPALT[0][1]; for (let i = 1; i < SPALT.length; i++) if (x >= SPALT[i][0]) { const a = SPALT[i], b = SPALT[i - 1]; return mi(a[1], b[1], (x - a[0]) / (b[0] - a[0])); } return SPALT.at(-1)[1]; };
const WINKEL = W([WK, 0, 0])[0], spalt = x => W([0, spaltL((x - KM[0]) / KK), 0])[1];
const kiefer = (x, unten, dy = 0) => { const g = auf(WK - .7, WK, x), t = klemm((x - WK) / .4), r = .5 * Math.sqrt(1 - (1 - t) ** 2), n = auf(.9, 0, dy); return unten ? g * mi(1, .5 + r, n) : g * (.5 - r) * n; };
/* Der ganze Kopf ist starr. Gedreht wird nur in einem schmalen Ring unter ihm, den die Kopffedern verdecken: so geht er 130 Grad herum, ohne dass etwas reißt */
const HALSRING = S.halsring || [-9.3, -4.4];
function knochen(p, seite) {
  if (p[1] < SK.KNIE[1] + 2.2 && p[0] > -5) { const s = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, s); if (d < .4 && (t > .25 || rumpf(p) > .2)) return [0, s > 0 ? 8 : 9, auf(.05, .6, t)]; }
  const l = L(p), b = klemm((l[1] - HALSRING[0]) / (HALSRING[1] - HALSRING[0])); if (b <= 0) return p[1] < SK.SCHWANZ[1] + 1 && p[0] < SK.SCHWANZ[0] + 1 ? [0, 10, auf(SK.SCHWANZ[1] + 1, SK.SCHWANZ[1] - 1.2, p[1])] : [0, 0, 0];
  const k = b * 6, i = Math.min(5, Math.floor(k));
  if (b >= 1 && l[0] > 5.2 + FX && Math.abs(l[2]) < 1.8) { const dy = l[1] - spaltL(l[0]), u = seite === undefined ? dy < 0 : seite < 0; return [6, 7, kiefer(l[0], u, Math.abs(dy)) * auf(1.8, .9, Math.abs(l[2])) * auf(-4.3, -3.2, l[1])]; }
  return [i, i + 1, k - i];
}
const K = { SK, WINKEL, spalt, kiefer, feld, normal, rumpf, kopf, bein, lage, knochen, bogen, KISTE };

/* ==================== 2. Kopf: Auge, Schnabel, Mund, Lidring (im Kopfmaß, gitter setzt um) ==================== */
const HORN = S.horn || [160, 151, 112], SPITZ = S.spitz || [208, 200, 166], LIPPE = S.lippe || [112, 84, 66];
function auge(feld, normal) { const [, y, z] = W([0, AO[0], AO[1]]); let x = KM[0] + 9 * KK; while (feld([x, y, z]) > 0 && x > KM[0]) x -= .01; const N = V.e(S.augenrichtung || [.87, .02, .46]), r = AR * KK; let o = [x + .20, y, z];
  /* steht der Augapfel oben über die Haut vor (flacher Scheitel), rückt er so weit hinein, dass der Lidring ihn fasst */ const X = V.e(V.x([0, 1, 0], N)), Y = V.x(N, X), vor = Math.max(...[.4, .8, 1.2, 1.57, 1.95].map(a => feld(V.p(V.p(V.p(V.p(o, N, -.80 * r), N, .6 * r), X, .8 * r * Math.cos(a)), Y, .8 * r * Math.sin(a))))); const HV = S.rund ? S.augevor ?? .32 : .13; if (S.rund || vor > HV * KK) o = V.p(o, N, (HV - .03) * KK - vor);
  return { ort: o, n: N, m: V.p(o, N, -.80 * r), r, iris: S.iris || [38, 26, 20], pupille: S.pupille || .8, ...(S.rund ? { mass: .93 * r, rund: S.rund, glanz: .72 } : {}), ...S.augeextra }; }
/* Schnabel von der Seite: First kommt aus den Borsten, biegt nach unten, Haken */
const FIRST = ver([[5.3, .1], [6.3, -.1], [6.95, -.62], [7.30, -1.4], [7.38, -2.3], [7.08, -3.3]]), KANTE = ver([[5.3, -1.5], [5.9, -1.66], [6.3, -1.85], [6.58, -2.12], [6.74, -2.55], [7.0, -3.26]]), BREIT = [[.56], [.58], [.54], [.42], [.25], [.03]].map(b => [b[0] * SG.gross]);
const UNTEN_O = ver([[5.3, -1.52], [5.9, -1.68], [6.3, -1.87], [6.56, -2.14]]), UNTEN_U = ver([[5.3, -2.1], [5.9, -2.4], [6.25, -2.5], [6.5, -2.45]]), UNTEN_B = [[.52], [.50], [.38], [.12]].map(b => [b[0] * SG.gross]);
function schnabel(feld, normal) {
  const M = { P: [], N: [], C: [], K: [], D: [] }, G = B.gitter(M), fl = p => feld(W(p)), nl = p => normal(W(p));
  const gitter = (P, w, farbe, kn, zu) => G(P.map(W), w, (p, i) => farbe(P[i], i), kn, i => W(zu(i)));
  { const P = [], w = 29, H = 48, m = []; for (let i = 0; i < H; i++) { const u = i / (H - 1) * 5, f = kurve(FIRST, u), k = kurve(KANTE, u), b = kurve(BREIT, u)[0]; for (let j = 0; j < w; j++) { const a = Math.PI * j / (w - 1), s = Math.sin(a), c = Math.cos(a), e = s ** .85; P.push([mi(k[0], f[0], e), mi(k[1], f[1], e), b * Math.sign(c) * Math.abs(c) ** .75]); m.push([mi(k[0], f[0], .3), mi(k[1], f[1], .3), 0]); } } gitter(P, w, (p, i) => { const u = Math.floor(i / w) / (H - 1) * 5; return V.mi(HORN, SPITZ, auf(1.5, 4.6, u)); }, 6, i => m[i]); }
  { const P = [], w = 15, H = 12, m = []; for (let i = 0; i < H; i++) { const u = i / (H - 1) * 3, o = kurve(UNTEN_O, u), k = kurve(UNTEN_U, u), b = kurve(UNTEN_B, u)[0]; for (let j = 0; j < w; j++) { const a = Math.PI * j / (w - 1), e = Math.sin(a) ** .8; P.push([mi(o[0], k[0], e), mi(o[1], k[1], e), b * Math.cos(a)]); m.push([o[0], o[1], 0]); } } gitter(P, w, () => V.m(HORN, .92), 7, i => m[i]); }
  const VORN = 6.52 + FX, lippe = (x, unten) => { let z = 3; const y = spaltL(x); while (fl([x, y, z]) > 0 && z > .2) z -= .01; const b = kurve(unten ? UNTEN_B : BREIT, klemm((x - 5.3 - FX) / .42, 0, unten ? 3 : 4))[0]; return mi(z, b, auf(6.28 + FX, 6.5 + FX, x)); };
  for (const s of [1, -1]) { const H = 41, w = 9, P = [], m = [], kn = []; for (let i = 0; i < H; i++) { const e = i / (H - 1) * 2 - 1, u = e > 0, t = Math.abs(e), x = WK + (VORN - WK) * t ** 1.5, an = Math.PI / 2 * (1 + Math.sign(e) * auf(0, .6, x - WK)), y = spaltL(x), z = lippe(x, u), nn = V.e(V.mi(nl([x, y, z]), [0, 0, 1], auf(6.28 + FX, 6.5 + FX, x))), r = .07 * Math.sqrt(Math.max(.004, 1 - t ** 6)), auss = [Math.cos(an) * .12 - Math.sin(an), Math.cos(an), 0], A = V.e(V.p(auss, nn, -V.k(auss, nn))), c = V.p([x, y, z], A, r * .7);
      for (let j = 0; j < w; j++) { const a = 2 * Math.PI * j / (w - 1), p = V.p(V.p(c, A, r * Math.cos(a)), nn, r * .8 * Math.sin(a)); P.push([p[0], p[1], s * p[2]]); m.push([c[0], c[1], s * c[2]]); kn.push(6 + kiefer(x, u)); } } gitter(P, w, () => LIPPE, kn, i => m[i]); }
  for (const u of [false, true]) { const H = 20, w = 11, P = [], m = [], kn = [], hinten = 5.3 + FX, vorn = u ? 6.52 + FX : 6.75 + FX; for (let i = 0; i < H; i++) { const x = mi(hinten, vorn, i / (H - 1)), y = spaltL(x), z = x < WK ? lippe(WK, u) * Math.sqrt(klemm((x - hinten) / (WK - hinten))) : lippe(x, u) * .95;
      for (let j = 0; j < w; j++) { const q = j / (w - 1) * 2 - 1, wo = .20 * (1 - q * q) * auf(hinten, 6.0 + FX, x) * (u ? .4 : 1) * auf(vorn, 6.3 + FX, x); P.push([x, y + (u ? -wo : wo), z * q]); m.push([x, y + (u ? -3 : 3), 0]); const xi = x - .7 * (1 - q * q); kn.push(6 + (xi < WK ? .5 : kiefer(xi, u))); } }
    gitter(P, w, () => [142, 84, 78], kn, i => [P[i][0], P[i][1] + (u ? -3 : 3), P[i][2]]); }
  /* Lider: schmaler Hautring, liegt auf dem Augapfel und läuft unter die Federn */
  const A = auge(feld, normal), f0 = A.r / 1.06, RI = S.ring || [78, 56, 46]; for (const s of [1, -1]) { const n = [A.n[0], A.n[1], s * A.n[2]], X = V.e(V.x([0, 1, 0], n)), Y = V.x(n, X), w = 11, H = 61, P = [], m = [], f = []; for (let i = 0; i < H; i++) { const a = 2 * Math.PI * i / (H - 1), si = Math.sin(a), co = Math.cos(a), o1 = auf(-.05, .6, si), d = V.m(V.p(V.m(X, co * .79), Y, si * mi(mi(.78, .63, auf(-.2, .5, si)), .79, S.rund || 0)), f0), rho = V.l(d), h = Math.sqrt(Math.max(.01, A.r ** 2 - rho ** 2)), c = [A.m[0], A.m[1], s * A.m[2]], e = V.e(d);
      for (let j = 0; j < w; j++) { const t = j / (w - 1), k = klemm(t / .5), LR = S.rund ? S.lidrand ?? .075 : .08, aus = (t < .5 ? LR * k : LR + (t - .5) * .55) * f0, hoch = Math.max(h - .06, t < .1 ? 0 : .55 * A.r) + .10 * Math.sin(Math.PI * .5 * Math.min(1, k * 1.6)); let p = V.p(V.p(c, e, rho + aus), n, hoch); if (t > .5) { let g = [p[0], p[1], Math.abs(p[2])]; for (let q = 0; q < 3; q++) g = V.p(g, normal(g), -feld(g) - .08); g[2] *= s; p = V.mi(p, g, auf(.5, .95, t)); } P.push(p); m.push(c); f.push(t < (S.rund ? .46 : .12) ? [20, 16, 15] : V.mi(RI, V.m(RI, .62), Math.max(o1 * .8, auf(.4, .9, t)))); } } G(P, w, (p, i) => f[i], 6, i => m[i]); }
  return M;
}
const imSchnabel = l => { if (l[0] < 6.05 + FX) return false; const u = klemm((l[0] - 5.3 - FX) / .55, 0, 5); return l[0] > 7.2 + FX || Math.abs(l[2]) < .5 * SG.gross && l[1] < kurve(FIRST, u)[1] && l[1] > sy(-2.5); };
const kahl = (p, A) => { const l = L(p); const e = V.p([p[0], p[1], Math.abs(p[2])], A.m, -1), h = V.k(e, A.n); return V.l(e) < A.r * 1.03 || h > 0 && V.l(V.p(e, A.n, -h)) < A.r * (S.rund ? .76 : .68) || imSchnabel(l); };

/* ==================== 3. Kleingefieder ==================== */
/* wo auf dem Vogel: u Lage auf der Achse (0 Schwanz, 8 Kopf), v 1 Rücken bis -1 Bauch, s Schleier, bein 0 bis 1 */
function wo(p, n) { const s = lage(p), x = p[0] - s.c[0], y = p[1] - s.c[1], b = x * s.n[0] + y * s.n[1], r = Math.hypot(b, p[2]) || 1, se = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, se), amBein = p[1] < SK.KNIE[1] + 1.4 ? auf(.6, .1, d) * auf(-.4, .4, rumpf(p)) : 0, l = L(p); return { u: s.u, v: b / r, bein: amBein, t, kopf: auf(-6.0, -4.6, l[1]), schl: imSchleier(l), s, l }; }
const zumAuge = (p, A) => [p[0] - A.ort[0], p[1] - A.ort[1], p[2] - Math.sign(p[2] || 1) * A.ort[2]];
const laenge = (p, n, A) => { const w = wo(p, n), l = w.l; let Le = linear([[0, 3.2], [2, 3.3], [4, 3.1], [5.5, 2.8], [7, 2.4], [8, 2.2]], w.u);
  if (w.kopf > 0) { const a = V.l(zumAuge(p, A)) / A.r, schn = Math.hypot(l[0] - 6.8 - FX, l[1] + 1.4, l[2]); let k = w.schl < 1.16 ? mi(mi(.62, 1.75, auf(.9, 3.4, a)), .75, auf(.80, .94, w.schl)) : mi(1.05, 2.0, auf(1.16, 1.9, w.schl)); if (l[1] < -3.4 && w.schl > 1.05) k = mi(k, 2.4, auf(-3.4, -5.4, l[1]) * auf(1.05, 1.35, w.schl)); k = Math.min(k, linear([[0, .42], [1.2, .5], [2.4, 1.0], [4, 1.9]], schn)); Le = mi(Le, k * KK, w.kopf); }
  return mi(Le, mi(2.8, 2.5, w.t), w.bein); };
const abstand = p => { const l = L(p); if (p[1] < SK.KNIE[1] - 1 && p[0] > -5 && bein(p, p[2] < 0 ? -1 : 1)[0] < .4) return .22; if (l[1] < -5) return .25; const s = imSchleier(l); return s < .9 ? .172 : s < 1.25 ? .24 : .25; };
function strich(p, n, A) {
  const w = wo(p, n), l = w.l; let d = V.m(w.s.t, -1); if (w.v < 0 && w.u > 1.5) d = V.p(d, [0, -.2, 0]);
  if (w.bein > 0) { const se = Math.sign(p[2] || 1); d = V.mi(d, V.e(V.p([SK.FERSE[0], SK.FERSE[1], SK.FERSE[2] * se], [SK.KNIE[0], SK.KNIE[1], SK.KNIE[2] * se], -1)), w.bein); d = V.p(d, [-.1, -.7, 0], w.bein * auf(.1, .8, w.t)); }
  if (w.kopf > 0) { /* hinter dem Schleier vom Gesicht weg nach hinten und unten, im Schleier strahlig vom Auge weg */
    const h = V.e(V.p(V.e(V.p(l, [8.5, 2.4, 0], -1)), [-.25, -.55, 0])), e = V.e(zumAuge(p, A)), se = Math.sign(p[2] || 1), innen = auf(1.6, .5, Math.abs(l[2])), f = V.e(V.p(e, [.0, innen * (l[1] > 2.2 ? .9 : l[1] > .4 ? 1.5 : -1.3), se * .10 * innen])); let k = V.mi(h, f, auf(1.22, 1.06, w.schl)); if (l[1] < -3.6 && l[0] > 1) k = V.mi(k, [.05, -1, l[2] * .06], auf(-3.6, -5.2, l[1]) * auf(.98, 1.1, w.schl)); d = V.mi(d, V.e(k), w.kopf); }
  d = V.p(d, n, -V.k(d, n)); return V.l(d) < 1e-3 ? V.e(V.x(n, [0, 0, 1])) : V.e(d);
}
const D0 = { rand: null, randb: 0, typ: 0, w: 1, franse: .8, breit: .3, heb: .14, kehle: 0 };
function farbe(p, n, A, zz) {
  const w = wo(p, n), l = w.l, z = zz(), r = rausch(p[0] * .7 + 9, p[1] * .7, p[2] * .7 + 40), q = Math.abs(l[2]), y = l[1], a = { p, u: w.u, v: w.v, z, r, zz, x: l[0], y, q, s: w.schl };
  if (w.kopf > .4 && !(w.schl > 1.2 && y + (z - .5) * 1.8 + .10 * q < -2.6)) {
    const e = V.l(zumAuge(p, A)) / A.r, s = w.schl + (z - .5) * .05; let g;
    if (s < 1 + SL.randbreit) { /* Schleier: feine Kreise, dunkler Hof am Auge, Randreihe */
      const ri = .5 + .5 * Math.sin((e + (z - .5) * .25) * 5.2); let c = V.mi(SL.farben[0], SL.farben[1], klemm(.5 + (z - .5) * .8 + (ri - .5) * SL.ringe * 2)); c = V.mi(c, SL.auge, auf(1 + SL.augeweit * 1.6, 1.0, e + (z - .5) * .2) * SL.augestark);
      const bart = auf(-2.1, -2.7, y + .16 * q) * auf(2.6, 1.6, q) * auf(1.0, .86, s); c = V.mi(c, z > .7 ? V.m(SL.bart, .6) : SL.bart, bart * .85);
      const saum = auf(.70, .80, s) * auf(.94, .88, s); c = V.mi(c, SL.saum, saum * SL.saumstark); const rand = auf(.92, .96, s) * auf(1.06, 1.02, s); c = V.mi(c, V.mi(SL.rand, SL.saum, z > .82 ? .5 : 0), rand);
      g = { c, franse: .95, breit: mi(.125, .2, rand), heb: mi(.05, .16, rand), typ: 0 };
    } else g = { ...S.scheitel(a) };
    for (const [P, f, st = 1, mit = true] of S.striche || []) if (mit || s > 1) { const t = auf(1.15, .55, strecke(P, q + (z - .5) * .16, y + (r - .5) * .2)); if (t > 0) { const k = l[0] > 0 ? t * st : 0; g.c = V.mi(g.c, V.m(f, .93 + .12 * z), k); if (k > .5) { g.typ = 0; g.randb = 0; } } }
    if (y < -4.0 && s > 1.02 && l[0] > 0) g.kehle = 1; return { ...D0, ...g };
  }
  if (w.bein > .35) return { ...D0, ...S.hose({ ...a, t: w.t }) };
  if (w.v < -.25 && w.u < 1.5) return { ...D0, ...S.steiss(a) };
  if (w.v > .30 + (w.kopf > .4 ? -.1 : 0) - .10 * auf(5, 7, w.u)) return { ...D0, ...S.ruecken(a) };
  return { ...D0, kehle: auf(5.4, 6.6, w.u), ...S.unten({ ...a, L: laenge(p, n, A) }) };
}
/* Von Hand gesetzt: Unterschwanzdecken, Bürzel, Borsten um den Schnabel, Federohren */
function reihen(feld, normal) {
  const R = [], T = [...SR, 0], O = [-T[1], T[0], 0], haft = p => { for (let i = 0; i < 6; i++) p = V.p(p, normal(p), -feld(p) * .8); return p; }; let k = 0; const z1 = () => (++k * .6180339) % 1;
  const lege = (x, y, z, Le, unten, spreiz, f) => { const p = haft([x, y, z]), n0 = V.e(V.p(V.m(O, unten === false ? -1 : 1), [0, 0, z * .28])), d = V.e(V.p(V.p(T, O, unten || 0), [0, 0, z * spreiz])), n = V.e(V.p(n0, d, -V.k(n0, d))); R.push([p, { d, n, L: Le, fall: 0, f: { ...D0, ...f } }]); };
  for (let r = 0; r < 8; r++) for (let i = 0; i < 7; i++) { const z = (i - 3.25 + (r % 2) * .5) * .72; lege(SK.SCHWANZ[0] - .3 + r * .62, SK.SCHWANZ[1] - 2.0 - r * .12, z * .8 * BR, 7.6 - r * .35, Math.min(r * .05, .22), .04, S.steiss({ z: z1(), r: z1(), zz: z1 })); }
  for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) { const z = (i - 3 + (r % 2) * .5) * .62; lege(SK.SCHWANZ[0] - 1.2 + r * .5, SK.SCHWANZ[1] + 1.2 + r * 1.1, z * BR, 5.0 - r * .4, false, .05, S.buerzel({ z: z1(), zz: z1 })); }
  const nb = S.borsten ?? 2.0; if (nb) for (const s of [1, -1]) for (let r = 0; r < 6; r++) for (let i = 0; i < 13; i++) { /* vom Steg aus nach vorn, unten und außen: bedecken den Ansatz des Schnabels */
    const t = i / 12, vorn = r === 5, y = vorn ? mi(1.3, -.45, t) * SG.laenge : mi(1.6, -1.9, t) + (z1() - .5) * .25, z = vorn ? (i * .618 % 1) * .5 : .12 + r * .24 + .08 * z1(), l0 = [0, y, z]; l0[0] = 9; while (feld(W(l0)) > 0 && l0[0] > 2) l0[0] -= .02; if (vorn) l0[0] = Math.max(l0[0], linear([...FIRST].slice(0, 4).map(a => [a[1], a[0]]).reverse(), y) * auf(1.2, .1, y) - z * z * .9); if (vorn) l0[0] += .10; const fuer = vorn ? .25 * z : Math.max(0, r - .6) * .28, d0 = V.e([vorn ? .42 : mi(.50, .15, t) - .10 * r, -1, fuer + .10 + .15 * t]), n0 = vorn ? V.e([1, .35, z * .8]) : normal(W(l0)), d = V.e(V.p(d0, n0, -V.k(d0, n0) * .8)), n = V.e(V.p(n0, d, -V.k(n0, d))), g = p => [p[0], p[1], p[2] * s], c = V.mi(SL.borste[0], SL.borste[1], z1()); const Le = nb * (vorn ? .55 : 1) * (.6 + .45 * z1()) * mi(.8, 1, r / 4) * mi(1, .62, auf(.75, 1, t)); R.push([g(W(V.p(l0, n0, .04))), { d: g(d), n: g(n), L: Le * KK, fall: .04, f: { ...D0, c, franse: 1, breit: .11, heb: .05 } }]); }
  /* Federohr: ein Büschel wie ein Pinsel. Federn rundum auf einer länglichen Wurzel, die von der Braue schräg nach hinten außen läuft, außen kürzer, zur Spitze zusammenlaufend, am Fuß ein Kranz kurzer Deckfedern */
  const OH = S.ohren && { laenge: 6, ort: [1.5, 5.6, 3.6], richtung: [-.1, .93, .35], breit: 1, tiefe: .62, zahl: 9, dichte: 1, spitz: .55, saum: .2, quer: [-.5, 0, .87], farben: [[70, 48, 34], [190, 150, 104]], ...S.ohren };
  if (OH) { const N = Math.round(OH.zahl * 9 * OH.dichte), D = V.e(OH.richtung), Q0 = V.e(V.p(OH.quer, D, -V.k(OH.quer, D))), T0 = V.x(Q0, D), a = .95 * OH.breit, b = a * OH.tiefe, FU = Math.round(N * .8);
    for (const s of [1, -1]) for (let i = 0; i < N + FU; i++) { const fuss = i >= N, t = fuss ? 1 : Math.sqrt((i + .5) / N), w = i * 2.39996, u = Math.cos(w) * t, v = Math.sin(w) * t, m = fuss ? mi(.80, 1.08, z1()) : 1, z = z1(), g = p => [p[0], p[1], p[2] * s];
      const o = haft(W(V.p(V.p(OH.ort, Q0, u * a * m), T0, v * b * m))), aus = V.p(V.m(Q0, u), T0, v * 1.3), Le = OH.laenge * (fuss ? mi(.16, .58, z) : (1 - OH.spitz * t ** 1.6) * mi(.70, 1.06, z)), zu = fuss ? mi(-.08, .16, z1()) : -OH.spitz * 1.15 * a / OH.laenge, d = V.e(V.p(V.p(D, Q0, u * zu + (z1() - .5) * .13), T0, v * zu * OH.tiefe + (z1() - .5) * .13 + (fuss ? 0 : -.03)));
      /* Fahnen schauen rundum nach außen, die innersten nach vorn und hinten */ let n = V.p(V.p(aus, T0, (v > 0 ? 1 : -1) * .55), Q0, (z - .5) * .3); n = V.e(V.p(n, d, -V.k(n, d)));
      const hell = fuss ? mi(.25, .7, z) : auf(.5, 1, t) * mi(.15, .95, z), c = V.mi(OH.farben[0], OH.farben[1], hell);
      R.push([g(o), { d: g(d), n: g(n), L: Math.min(13, Le * KK), fall: fuss ? .08 : mi(.0, .07, t), f: { ...D0, c, typ: fuss && z > .5 ? 1 : 0, mc: OH.farben[0], w: 1.2, rand: OH.farben[1], randb: OH.saum * mi(.5, 1, t), franse: 1, breit: klemm(mi(.40, .60, z1()) * OH.breit ** .5 / Le, .055, .26), heb: .05 } }]); } }
  return R;
}

/* ==================== 4. Flügel und Schwanz ==================== */
/* Achse des angelegten Flügels läuft auf der Körperachse, Hülle flacher und breiter als der Rumpf */
const ACHSE0 = S.bug || [2.2, 19.0 + HO], FR = V.e([...(S.flrichtung || [-.515, -.857]), 0]), AD = [FR[0], FR[1]], AN = [FR[1], -FR[0]], FZ = S.flz || .90, FLG = S.fluegel || 1, TF = S.tief || 1, LA = 1.13 * FLG, LH = 1.15 * FLG;
const HM = [[-4, .2], [2, -.1], [8, -.35], [14, -.1], [19, .3], [24, .2], [32, -.5], [40, -1.4]], HH = [[-5, 2.8], [-3, 4.0], [-1, 5.1], [1, 5.9], [3, 6.4], [6, 6.8], [9, 6.8], [14, 6.0], [20, 4.4], [26, 3.2], [32, 2.6], [40, 2.2]].map(a => [a[0], a[1] * BR]), HB = [[-5, 3.4], [-3.5, 4.8], [-2, 6.3], [0, 7.4], [2, 8.35], [5, 9.0], [9, 8.8], [14, 7.0], [19, 5.2], [24, 3.9], [30, 3.0], [40, 2.4]].map(a => [a[0], a[1] * BR]);
const { quer } = Greif3d.huellen({ ACHSE0, AD, AN, HM, HH, HB }), tafel = Greif3d.tafel, HANDG = [-2, 19.5 * LA], SPITZE = [.2, 28.2 * LA];
const FEDERN = (() => {
  const F = [], neu = (g, i, f, z, o, Be, extra = {}) => F.push({ g, i, f, z, o, B: Be, ...extra });
  const arm = f => { const T = [[-.6, 19.6], [2.0, 14.6], [4.6, 9.4], [5.2, 5], [4.6, .8]], u = f * 4, i = Math.min(3, Math.floor(u)), t = u - i; return [mi(T[i][0], T[i + 1][0], t), mi(T[i][1], T[i + 1][1], t) * LA]; }, vorn = Y => Y < 19.5 * LA ? mi(-1.8, -3.8, auf(0, 12, Y)) : mi(-3.8, -.4, (Y - 19.5 * LA) / 9);
  /* breite Hand mit runder Spitze, die äußerste Schwinge deutlich kürzer */
  const PL = (S.hand10 || [21, 22.2, 24.0, 26.2, 28.6, 30.4, 31.0, 30.0, 27.2, 21.6]).map(x => x * LH), PW = [9, 13.5, 19, 25.5, 33, 41, 49.5, 58, 66, 74], FI = S.finger ?? 4;
  for (let i = 0; i < 10; i++) { const f = i / 9, zt = [28, 29.6, 31.2, 32.8, 34.2, 35.4, 36.2, 36.2, 34.6, 30.8][i] * FZ, ge = i > 9 - FI; neu(0, i, f, { a: [mi(9.5, 6.5, f), mi(-2.2, -4.0, f)], b: [zt, quer(zt, mi(.85, .20, f))], h: .02 + .02 * f }, { p: [mi(HANDG[0] + 1.2, SPITZE[0], f), mi(HANDG[1] + .9, SPITZE[1], Math.pow(f, .85))], w: PW[i], L: PL[i], h: -.035 * i }, ge ? 1.55 : 1.8, { finger: ge ? 1 : 0, weit: ge ? 1.75 : 1.6 }); }
  const NA = 14; for (let i = 0; i < NA; i++) { const f = i / (NA - 1), s = auf(.62, 1, f), zt = (mi(24, 30, auf(0, .62, f)) - 6.0 * s) * FZ + .35 * wuerfel(i, 1); neu(i > 10 ? 6 : 1, i, f, { a: [mi(5.5, 10.5, f), quer(8, mi(-.52, .85, f) + .2 * auf(.7, 1, f))], b: [zt, quer(zt, mi(-.72, 1.12, Math.pow(f, .9)) + .30 * auf(.72, 1, f))], h: .16 + .012 * i }, { p: arm(f), w: mi(9, -7, f), L: (mi(21.4, 20.4, f) - 5.6 * s + .9 * Math.sin(Math.PI * f)) * TF, h: .02 + .03 * i }, i > 10 ? 2.0 : 1.95, { weit: 1.12 * Math.max(1, LA / 1.05) }); }
  for (let i = 0; i < 10; i++) { const f = i / 9; neu(2, i, f, { a: [mi(5, 3.6, f), mi(-3.0, -4.3, f)], b: [mi(15.5, 13.5, f) * FZ, mi(-3.1, -4.0, f)], h: .30 }, { p: [mi(HANDG[0] + .3, SPITZE[0] - .5, f), mi(HANDG[1] + .6, SPITZE[1] - .4, f)], w: mi(12, 78, Math.pow(f, 1.1)), L: mi(9.4, 7.6, f) * TF, h: .30 }, 1.35, { art: 1 }); }
  for (let i = 0; i < 3; i++) neu(5, i, i / 2, { a: [3.4, -3.3 - .1 * i], b: [(11 - 1.8 * i) * FZ, -3.9 - .1 * i], h: .36 + .05 * i }, { p: [-2.9, HANDG[1] + .7 + .3 * i], w: 60 + 7 * i, L: 7.8 - 1.3 * i, h: .42 + .06 * i }, 1.0);
  /* art 5 bleibt frei: so nennt js/greif3d.js die Schulterfedern, sie tragen die hellen Flecken */
  const reihe = (n, art, z0, z1, bo, L0, Be, vo, ho) => { const nr = art > 5 ? art - 1 : art; for (let i = 0; i < n; i++) { const k = art * 17 + i, f = klemm((i + (art % 2) * .5) / (n - .5)), r = arm(f), x = mi(r[0], vorn(r[1]), vo), L1 = L0 * (1 + .08 * wuerfel(k, 2)), zt = (mi(z0, z1, f) + bo * Math.sin(Math.PI * f) + (nr > 3 ? 1.5 * Math.pow(1 - f, 3) : 0)) * mi(1, FZ, .7) + .42 * wuerfel(k, 3), a = mi(-.60, .86, f) + .035 * wuerfel(k, 4); neu(2, i, f, { a: [zt - L1, quer(Math.max(1, zt - L1), a * .98)], b: [zt, quer(Math.max(1, zt), a)], h: .30 + .05 * (nr - 2) }, { p: [x, mi(r[1], r[1] * 1.03, vo)], w: mi(10, -6, f) + 3 * wuerfel(k, 5), L: L0 * mi(1, .84, auf(.7, 1, f)) * (1 + .05 * wuerfel(k, 6)) * TF * 1.06, h: ho + .012 * i }, Be * (1 + .12 * wuerfel(k, 7)), { art, weit: 2.0 - .06 * nr }); } };
  reihe(11, 2, 16.6, 22.0, .6, 9.4, 1.0, .08, .46); reihe(9, 3, 12.9, 17.6, .8, 7.0, 1.16, .30, .60); reihe(8, 4, 10.1, 13.8, .7, 5.6, 1.2, .46, .66); reihe(8, 6, 7.6, 10.6, .6, 4.9, 1.14, .585, .61); reihe(8, 7, 5.5, 7.8, .5, 4.3, 1.08, .71, .56); reihe(8, 8, 3.7, 5.3, .4, 3.7, 1.02, .835, .51); reihe(8, 9, 2.1, 3.1, .3, 3.2, .96, .96, .46);
  for (let r = 0; r < 5; r++) for (let i = 0; i < 14; i++) { const f = i / 13, a = arm(f), x = mi(a[0], vorn(a[1]), [.05, .28, .48, .68, .88][r]); neu(3, i, f, { a: [mi(5, 9, f), mi(-3, 4, f)], b: [mi(10, 14, f), mi(-3, 4, f)], h: .06 }, { p: [x, a[1]], w: mi(10, -6, f), L: [8.6, 6.6, 5.4, 4.7, 3.8][r] * TF, h: -.24 - .07 * r }, 1.6 - .08 * r, { art: r, unter: 1 }); }
  for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) { const f = i / 9; neu(3, i, f, { a: [mi(5, 4, f), mi(-3, -4, f)], b: [mi(12, 10, f), -3.6], h: .05 }, { p: [mi(HANDG[0] + .3 - r * .6, SPITZE[0] - .3 - r * .2, f), mi(HANDG[1] + .5, SPITZE[1] - .3, f)], w: mi(12, 78, Math.pow(f, 1.1)), L: mi([8.6, 5.8, 3.8][r], [6.8, 4.6, 3.1][r], f) * TF, h: -.42 - .07 * r }, 1.35, { art: 5 + r, unter: 1 }); }
  return F;
})();
const SCHULTER = (() => { const Q = []; for (let r = 0; r < 7; r++) for (let i = 0; i < 4; i++) { const k = r * 11 + i, f = (i + (r % 2) * .5) / 3.5, zt = ([3.4, 5.7, 8.1, 10.7, 13.4, 16.3, 19.2][r] - f * [.2, .4, .7, 1.1, 1.6, 2.2, 2.6][r]) * mi(1, FZ, .7) + .5 * wuerfel(k, 11), Le = [4.8, 5.4, 6.0, 6.8, 7.8, 8.8, 9.6][r] * (1 + .06 * wuerfel(k, 12)), a = mi(1.50, .50, f) + .04 * wuerfel(k, 13); Q.push({ a: [zt - Le, quer(Math.max(0, zt - Le), a + .03)], b: [zt, quer(Math.max(0, zt), a - .02)], h: [.5, .75, .88, .92, .92, .9, .85][r], B: [1.15, 1.25, 1.38, 1.5, 1.6, 1.65, 1.6][r] * (1 + .08 * wuerfel(k, 14)), r, i }); } return Q; })();
const BUERZEL = (() => { const Q = [], Y = [[8, 6.6], [12, 5.9], [16, 4.7], [20, 3.2], [24, 1.9], [30, .4]], Z = [[8, 6.6], [14, 5.0], [18, 3.6], [22, 2.8], [30, 2.4]], C = [[8, 0], [19, .4], [30, -.4]], pt = (u, a) => { const c = tafel(C, u), y = c + (tafel(Y, u) * BR - c) * Math.cos(a), z = tafel(Z, u) * BR * Math.sin(a); return [ACHSE0[0] + AD[0] * u + AN[0] * y, ACHSE0[1] + AD[1] * u + AN[1] * y, z]; }; [[17, 25.4, 5], [13.8, 21.8, 5], [10.8, 18, 4]].forEach(([u0, u1, n], r) => { for (let i = 0; i < n; i++) { const a = ((i + .5) / n * 2 - 1) * 1.05, e = u1 - 1.6 * a * a + .3 * wuerfel(i, r + 20); Q.push({ P: [pt(u0, a), pt((u0 + e) / 2, a * .97), pt(e, a * .9)], w: [[.4, 1, 1], [0, .4, .9], [0, 0, .35]][r], a, r, i, B: 1.75 }); } }); return Q; })();
const SLA = S.schwanz || 15, SCHWANZ = { richtung: [...SR, 0], oben: [SR[1], -SR[0], 0], federn: [...Array(12)].map((_, i) => { const s = i % 2 ? 1 : -1, k = Math.floor(i / 2), f = (k + .5) / 6; return { s, k, w: [s * f * 5, s * f * (S.faecher || 52)], z: s * f * 1.5, dach: [s * f * .85, s * f * .12], hoch: [.5 - k * .09 - f * f * .8 - (s > 0 ? .04 : 0), .5 - k * .09 - (s > 0 ? .04 : 0)], L: SLA + 1.6 - (S.stufe ?? .10) * k * k, B: S.schwanzbreit || 1.75, bi: -.03, zz: (i * .37 + .2) % 1, sw: .012 }; }) };

/* ==================== 5. Muster der großen Federn: Tarnkleid aus dunklem Schaft, Querästen, Binden und hellen Flecken ==================== */
const TA = { dunkel: [58, 40, 29], braun: [124, 88, 60], hell: [186, 150, 110], weiss: [236, 228, 210], unten: [222, 206, 178], baender: [6.5, 5.5, 6], flecken: 1, unterband: .8, ...S.tarn }, zahl = x => { const t = String(+x.toFixed(4)); return /\./.test(t) ? t : t + "."; }, v3 = c => `vec3(${lin(c).map(zahl).join(",")})`;
const GLSL = {
  konst: `const vec3 DU=${v3(TA.dunkel)},BR=${v3(TA.braun)},HE=${v3(TA.hell)},WE=${v3(TA.weiss)},UN=${v3(TA.unten)};
/* dunkler Schaftstrich mit Querästen: k Zahl der Äste, b Breite des Strichs */float ast(float x,float y,float k,float b,float z){float a=abs(x),s=smoothstep(b+.07,b-.05,a+.10*y),q=(y+a*.22)*k+z*9.,w=fwidth(q)+.10,r=smoothstep(.24+w,.24-w,abs(fract(q)-.5)*(1.+.7*hs(vec2(floor(q),z*7.)))),e=smoothstep(.95,.35,a/(.45+.55*hs(vec2(floor(q)+3.,z*31.+step(0.,x)))));return clamp(max(s,r*e*.85),0.,1.)*smoothstep(.02,.15,y);}
/* feines Gekritzel */float krizel(float x,float y,float z){return ra1(y*34.+x*5.*sin(z*50.+y*9.),z*13.)*.6+.4*ra1(y*61.-x*7.,z*29.);}`,
  muster: `float kz=krizel(x,y,z),h1=hs(vec2(z,3.)),h2=hs(vec2(z,8.));
  if(g<.5){/* Handschwingen: breite dunkle Binden, dazwischen hell, auf der Außenfahne am hellsten */float b=band(y,${zahl(TA.baender[0])},.52,z*.25),sp=smoothstep(.80,.97,y);if(un){c=mix(UN,UN*.72,ax*.4);c=mix(c,DU*1.8,b*${zahl(TA.unterband)}*smoothstep(.22,.5,y));c=mix(c,DU*2.6,sp*.5);}else{c=mix(BR*1.05,HE*1.05,step(0.,x)*.65+.15*kz);c=mix(c,DU*1.15,b*.88);c=mix(c,mix(DU,BR,.45+.4*kz),sp*.8);}}
  else if(g<1.5){float b=band(y,${zahl(TA.baender[1])},.50,z*.2);if(un){c=mix(UN,UN*.75,ax*.4);c=mix(c,DU*2.,b*${zahl(TA.unterband)}*.8*smoothstep(.15,.45,y));}else{c=mix(BR,HE*.85,.25+.35*kz);c=mix(c,DU*1.2,b*.8);c=mix(c,HE*1.15,smoothstep(.93,.99,y)*.6);}}
  else if(g>5.5){c=mix(BR*.85,HE*.9,.15+.5*kz);c=mix(c,DU,band(y,5.,.38,z*.3)*.55);c=mix(c,DU*.9,ast(x,y,6.,.06,z)*.5);if(un)c=mix(c,UN,.4);}
  else if(g<2.5){/* Decken und Schulter */float schul=step(4.5,ar)*step(ar,5.5),gr=step(1.5,ar)*step(ar,3.5);c=mix(BR*.70,HE*.80,clamp(kz*1.5-.45,0.,1.)*(.35+.7*h1));c=mix(c,DU*.85,ast(x,y,mix(6.5,4.5,smoothstep(3.,9.,ar)),.17,z)*.95);if(ar<1.5)c=mix(mix(BR*.8,HE*.7,kz*.6),DU,band(y,4.,.5,z*.3)*.8);c=mix(c,HE*1.05,smoothstep(.86,.99,kr)*.35*h2);
    /* helle Tropfen: äußere Schulterfedern und Spitzen der großen und mittleren Decken */float t=schul*step(2.5,i)*step(.25,h2)+gr*step(.62,h1)*.9,fl=smoothstep(mix(.62,.50,schul),mix(.70,.60,schul),y)*smoothstep(.98,.92,y)*smoothstep(-.02,.16,x-mix(.12,-.25,schul)*smoothstep(.9,.5,y))*smoothstep(.95,.70,r+max(0.,y-.8)*1.6);c=mix(c,WE*mix(.80,.96,schul),clamp(t,0.,1.)*fl*${zahl(TA.flecken)});}
  else if(g<3.5){/* Unterflügeldecken hell, dunkle Spitzen der großen Handdecken */c=mix(UN*1.25,HE,.18*h1);if(ar<4.5&&ar>.5)c=mix(c,DU*2.,smoothstep(.20,.08,ax)*smoothstep(.35,.6,y)*step(.45,h2)*.55);if(ar>4.5&&ar<5.5)c=mix(c,DU*1.4,smoothstep(.55,.8,y)*.85);}
  else if(g<4.5){float m=smoothstep(.5,2.,i),b=band(y*vL/17.,${zahl(TA.baender[2])},.42,z*.2);if(un){c=mix(UN*.95,HE,.2);c=mix(c,DU*2.2,b*.55*smoothstep(.15,.4,y));}else{c=mix(BR,HE*.85,.2+.4*kz);c=mix(c,DU*1.1,b*mix(.35,.8,m));}c=mix(c,WE*.9,smoothstep(.945,.985,y)*.8);}
  else c=mix(BR*.8,DU,band(y,3.5,.5,z)*.8);
`,
  lauf: lin(S.lauffarbe || [186, 168, 138]), schaft: [.45, .36, .26], bauch: lin(S.bauch || [206, 188, 156]), lid: S.lid ? S.lid.map(lin) : [lin([122, 88, 64]), lin([168, 126, 92])], glanz: [.45, .42, .38], hornglanz: .7,
  rund: [.34, .30, .46, .45, .20, .40], kerbe: [.70, .66, .55, .75, .82], atem: [22, 15], ...S.glsl
};

/* ==================== 6. Beine, Rumpfform im Flug, Verhalten ==================== */
const bf = S.fuss || 1, BE = S.befiedert === null ? null : { bis: .95, reihen: 7, rund: 18, L: 2.3, B: .42, dick: .62, streu: .2, ...S.befiedert };
const BEIN = { farbe: S.beinfarbe || [172, 156, 128], kralle: S.kralle || [40, 36, 36], knie: .5 * bf, lauf: [(BE ? .62 : .46) * bf, .1, .16], sohle: .46 * bf, zehen: [[.95, 2.5 * bf], [.18, 3.1 * bf], [-.42, 2.7 * bf]], zehR: [.52 * bf, .38 * bf, .07], hinten: [1.7 * bf, 1.6 * bf], krallen: [1.4 * bf, 1.55 * bf, 1.5 * bf], krallR: [.22 * bf, .018], befiedert: BE };
const FORM = { schmal: [[.92, .86, .9], [.86, .80, .86], [.82, .76, .83], [.80, .75, .82], [.82, .75, .82], [.88, .75, .86], [.95, .76, .92], [1, .84, .98], [1, 1, 1]], beuge: [0, 0, 0, 0, .10, .22, .20, .10, 0], knieFlug: [2.6, 1.8, .40], laufFlug: .30, ...S.form };
const vhm = (a, b) => { const r = { ...a }; for (const n in b) r[n] = b[n] && typeof b[n] === "object" && !Array.isArray(b[n]) ? vhm(a[n] || {}, b[n]) : b[n]; return r; };
/* Eulen: langsamer, weicher, tiefer Schlag, kein Rütteln, der große Kopf bleibt waagerecht. Kopfdrehen, Peilen, Blinzeln, Dösen und Rufen im Satz „eule“ */
const VH = vhm({
  schlag: 2.5, schlagAbflug: 2.9, schlagRuettel: 3.0, bremsschlag: 3.4, nick: -.86, V: 640, V2: 600, R: 1050, anstieg: 25, ruettel: { anteil: 0 },
  flug: { hub: [.10, .10, .26], amp: [.58, .74, .42], hand: .06, dreh: [.02, .20], pfeil: [.06, .10], last: [.16, .10], faecher: [.45, .28, .9], bob: 1.1, kopf: [2.4, .2, 0] },
  flugfuss: [[-9.6, .6, 1.5], [7.6, -7.0, 3.0]], beinMax: 12.0, bein: { rast: [.8, 4.6, .6, .95, .55], streck: [-6.4, 1.6, -.9, .55, 1.15] },
  rufen: { offen: .10, takt: 2.6, n: 2, kehle: 1.0, kn: .04 },
  putz: { brust: { kd: .30, kn: -.95, kr: .10, hv: 1.0, hh: -1.0, hs: .3, plust: .25, nick: .05 }, schulter: { kd: 1.75, kn: -.55, kr: .10, hv: -.4, hh: -.8, hs: 1.0, plust: .15, nick: .02 }, ruecken: { kd: 2.45, kn: -.40, kr: 0, hv: -1.0, hh: -.6, hs: .6, plust: .15, nick: 0 }, fluegel: { kd: 1.6, kn: -.7, kr: .2, hv: -.4, hh: -1.0, hs: 1.4, plust: .15, nick: 0, roll: .03, fl: .3 } },
  ast: { dick: .85, winkel: 48 }, satz: "eule"
}, S.vh || {});
const FF = VH.flugfuss[0], HU = SK.HUEFTE, FLUG = { flug: 1, nick: VH.nick, schlank: 1, fl: 1, fr: 1, al: .12, ar: .12, hl: .06, hr: .06, pl: .05, pr: .05, last: .10, faecher: .5, hv: VH.flug.kopf[0], hh: VH.flug.kopf[1], fuss: [1, -1].map(q => [HU[0] + FF[0], HU[1] + FF[1], FF[2] * q, 0, .8, 2.6]), bodenlos: true };
const WT = 67 * FLG, MY = HU[1] + 3, SV = [-3, 11, 0], AU = [KM[0] + 3 * KK, KM[1] + .2, 0], KW = 9.5 * KK, KX = 14, KY = HU[1] + 6.5, unten = SK.SCHWANZ[1] + SR[1] * SLA - .6, hinten = SK.SCHWANZ[0] + SR[0] * SLA - .8, PB = VH.putz.brust;
const ohrhoch = S.ohren ? Math.max(0, W([0, (S.ohren.ort || [0, 5.6])[1] + (S.ohren.laenge || 6) * .9, 0])[1] - KM[1] - 7.6 * KK) : 0;
return {
  saat: 20261231 + (S.saat || 0),
  app: { bau: "eule", box: [[hinten, KM[0] + 8.2 * KK], [unten, KM[1] + 7.7 * KK + ohrhoch]], mitte: [0, 13, 0], stand: [SK.FUSS[0], 0, SK.FUSS[2]], spann: WT, schwanz: SLA, wesen: { gleiten: S.gleiten ?? .3, gewichte: { suchen: 0, haengen: 0, schwanz: 0, ...S.gewichte } } },
  K, auge, schnabel, kahl, GF: { laenge, abstand, strich, farbe, reihen },
  haut: { h: .42, tief: p => { const l = L(p); return -.14 - .5 * auf(-8.5, -7, l[1]) * auf(-3.6, -4.8, l[1]); } },
  mund: { yMin: W([0, -3.4, 0])[1], innen: (x, y, z) => { const l = L([x, y, z]); return l[0] >= 6.3 + FX && Math.abs(l[2]) < .5 * SG.gross && l[1] < sy(-.4) && l[1] > sy(-2.4); }, kehlAb: 999 },
  fl: { ACHSE0, AD, AN, HM, HH, HB, FEDERN, SCHULTER, BUERZEL, buerzelAr: 10, p: { schulter: [2.4, 3.0, 4.6 * BR], hand: HANDG, knick: [17.5 * LA, 20.5 * LA], hd: 19.8 * LA, NY: Math.ceil(30 * LA), wink: [12 * LA, 25 * LA], wende: [10 * LA, 22 * LA], twist: 26 * LA, ...S.flp } },
  sw: SCHWANZ, bein: BEIN, form: FORM, vh: VH, haken: {}, glsl: GLSL, schatten: { r: [30, 70], mitte: [[-3, 12], [0, 14]] }, kopfExtra: {},
  ansichten: { unten: [90, -78, [-1, MY, 0], WT * 1.03, FLUG], oben: [90, 78, [-1, MY, 0], WT * 1.03, FLUG], flug: [35, -16, [-1, MY, 0], WT * 1.03, FLUG], flugs: [0, 4, [-1, MY + 1, 0], 28, FLUG], flugv: [90, 2, [0, MY + 2, 0], WT * 1.03, FLUG], flugvn: [80, 0, [6, MY + 2, 0], 20, FLUG], foben: [85, 50, [4, MY, 0], 26, FLUG],
    seite: [0, 3, SV, 24, {}], links: [180, 3, SV, 24, {}], schraeg: [38, 6, SV, 24, {}], schraeg2: [60, 5, SV, 24, {}], vorn: [90, 3, [0, 11, 0], 24, {}], hinten: [-90, 10, SV, 24, {}], schulter: [-38, 12, SV, 24, { kd: .9 }], blick: [-60, 8, SV, 24, { kd: 2.3 }], blick2: [38, 6, SV, 24, { kd: .75 }], brust: [70, 3, [6, 13, 0], 11, {}], beine: [50, 5, [0, 4, 0], 8, {}], ruecken: [-20, 40, SV, 22, {}],
    kopf: [0, 2, AU, KW, {}], kopf3: [45, 3, AU, KW, {}], kopfv: [90, 0, AU, KW, {}], kopfh: [-60, 10, AU, KW, {}], kopfo: [60, 45, AU, KW, {}], kinn: [75, -35, AU, KW, {}], kd1: [0, 3, AU, KW + 1.5, { kd: 1.2 }], kd2: [-90, 5, AU, KW + 1.5, { kd: 2.3 }], kd3: [90, 3, AU, KW + 1.5, { kd: 2.3 }], kd4: [40, 5, AU, KW + 1.5, { kd: -2.3 }], blinz: [70, 3, AU, KW, { lid: .5 }], zu: [70, 3, AU, KW, { lid: 1 }], offen: [55, 0, AU, 6, { schnabel: .4 }], schnabel: [20, 0, W([6, -1, 0]), 3.2, {}], ruf: [60, 3, [KM[0] + 2, KM[1] - 2, 0], KW + 2, { schnabel: .10, kehle: 1, kn: .04 }],
    fkopfs: [0, 0, [KX, KY, 0], 12, FLUG], fkopfo: [70, 40, [KX, KY, 0], 12, FLUG], fkopfu: [80, -25, [KX, KY, 0], 12, FLUG], brustputz: [40, 4, [3, 20, 0], 13, { kd: -PB.kd, kn: PB.kn, hv: PB.hv, hh: PB.hh, hs: PB.hs, lid: .1 }], brustputzv: [75, 12, [3, 20, 0], 13, { kd: -PB.kd, kn: PB.kn, hv: PB.hv, hh: PB.hh, hs: PB.hs, lid: .1 }], ...S.ansichten }
};
};
module.exports = Object.assign(eulen, { lin, strecke });

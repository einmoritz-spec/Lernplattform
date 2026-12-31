/* Gemeinsames der Schwimmvögel (Enten, Säger, Gänse, Schwäne, Taucher, Kormoran, Rallen), keine eigene Art. Die Art-Dateien geben Maße, Farben und Muster mit, ohne Angabe gelten die Maße der Stockente.
   Maße in Bauplan-cm (der Vogel ist gestreckt 54 lang), Blick +x, oben +y, rechte Seite +z, Boden y = 0 unter den Füßen des stehenden Vogels. wl: Höhe der Wasserlinie am stehenden Vogel, im Wasser sinkt er um dieses Maß.
   Was eine Art angeben kann (S, Grundwert in Klammern):
     Körper   achse (8 Punkte [x, y, oben, unten, seitlich] vom Schwanzansatz zum oberen Hals, der neunte folgt dem Kopf), breit (1), flanke ({ m, r } zwei weiche Polster an den Seiten, null keine), sk (einzelne Gelenke), schwanzrichtung ([-.985, .17]), wl (10.5)
     Kopf     lehne ([-1.5, -1.3] Versatz von Kopf und oberem Hals in der Ruhe, bei HALS_LANG, Stehern und Küken 0), kopfmitte ([14.2, 30.2] Welt), kopf (1 Größe), kopfbreit (1), kopfneig (0, + hebt den Schnabel, Bogenmaß), kopfkugeln ([{ m, r, w, k }] weitere Polster im Kopfmaß: Schopf, Stirn, Wange), schaedel (eigene Funktion statt der Entenform),
              halsdick (1, Halsansatz am Kopf), auge (.56), augenort ([7.5, 34.1] Kopfmaß), iris, pupille, ring, ringaussen, ringbreit, augeextra
     Schnabel schnabelform { x 9.0, lang 7.0, ab 9.7 (ab hier sichtbar), kante, oben, unten, breit: Tabellen [[t, Maß], …], rund .86 (ab diesem t vorn rund geschlossen), eck .82 (kleiner = kantiger Querschnitt) },
              schnabelfarbe({ t, h, oben, w }) → RGB (h 0 Kante bis 1 First, w 0 Mitte bis 1 Rand), winkel (9.2 Mundwinkel), lippe, rachen, zunge
              kuppeln ([{ m, r, w, farbe }] glatte Haut am Kopf im Kopfmaß: Höcker, Stirnplatte)
     Federn   federn (1 Länge des Kleingefieders), zusatz({ W, L, V, normal, haft, wurf }) → [[Ort, { d, n, L, fall, f }], …] eigene Einzelfedern (Schopf, Erpellocken)
     Flügel   bug, flrichtung, flz (.82 Länge angelegt), flhoch (1), flbreit (1), arm (.84), hand (1), hand10, zu10, tief (.62), fbreit (.78), spann (45 halbe Spannweite), finger (0)
     Schwanz  schwanz (9.5), schwanzbreit (1.25), stufe (.16), spiess (0 mittlere Federn länger), faecher (42), federzahl (16), schwanzdach (1)
     Beine    fuss (1), lauf (1 Dicke), beinfarbe, kralle, zehen, haut (.97 Schwimmhaut, Anteil der Zehenlänge), hautfarbe, schwimmhaut: false (keine)       Verhalten vh, gewichte, gleiten, taucht, gruendelt, bau (schwimmer; steher für Arten, die meist an Land stehen)
     Farben   farbe(o) → { c, rand, randb, typ, mc, w, franse, breit, heb, kehle } für jede kleine Feder. o.teil: kopf, hals, ruecken, unten, hose, steiss, buerzel. o.x, o.y vom Auge aus und o.l im Kopfmaß, o.p Welt, o.u Lage auf der Achse (0 Schwanzansatz, 3 bis 5 Brust und Rücken, 6 bis 8 Hals und Kopf), o.v 1 oben bis -1 unten, o.z Zufall je Feder, o.r weicher Zufall je Ort, o.t am Bein
   Der Kopf ist im „Kopfmaß“ gebaut: Kopfmitte bei 6,2 / 33,4, Mundspalt am Schnabelansatz bei y 32. */
"use strict";
const { klemm, mi, auf, V, kurve, tafel: linear, rausch } = require("../rechnen.js"), B = require("../bau.js"), { kugel, kegel, weich, wuerfel } = B;
require("../../../js/greif3d.js");
/* glatte Kurve durch eine Tabelle, ohne Überschwingen */
const glatt = T => { const n = T.length, s = [...Array(n - 1)].map((_, i) => (T[i + 1][1] - T[i][1]) / (T[i + 1][0] - T[i][0])), m = T.map((_, i) => !i ? s[0] : i === n - 1 ? s[n - 2] : s[i - 1] * s[i] <= 0 ? 0 : 2 * s[i - 1] * s[i] / (s[i - 1] + s[i])); return x => { if (x <= T[0][0]) return T[0][1]; if (x >= T[n - 1][0]) return T[n - 1][1]; let i = 0; while (x > T[i + 1][0]) i++; const h = T[i + 1][0] - T[i][0], u = (x - T[i][0]) / h, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * T[i][1] + (u3 - 2 * u2 + u) * h * m[i] + (3 * u2 - 2 * u3) * T[i + 1][1] + (u3 - u2) * h * m[i + 1]; }; };
const vhm = (a, b) => { const r = { ...a }; for (const n in b) r[n] = b[n] && typeof b[n] === "object" && !Array.isArray(b[n]) ? vhm(a[n] || {}, b[n]) : b[n]; return r; };
module.exports = (S, kleid) => {
/* lehne: Kopf und Hals entspannt zurückgenommen, die Brust wölbt sich davor. Lange Hälse, Steher und Küken geben ihre Haltung selbst vor */
const BR = S.breit || 1, KK = S.kopf || 1, LE = S.lehne || (S.sk?.HALS_LANG || S.bau === "steher" || KK > 1.25 ? [0, 0] : [-1.5, -1.3]), KM = (S.kopfmitte || [14.2, 30.2]).map((x, i) => x + LE[i]), KB = S.kopfbreit || 1, KN = S.kopfneig || 0, WL = S.wl ?? 10.5, cN = Math.cos(KN), sN = Math.sin(KN);
const W = l => { const x = l[0] - 6.2, y = l[1] - 33.4; return [KM[0] + KK * (x * cN - y * sN), KM[1] + KK * (x * sN + y * cN), KK * l[2]]; }, L = p => { const x = (p[0] - KM[0]) / KK, y = (p[1] - KM[1]) / KK; return [6.2 + x * cN + y * sN, 33.4 - x * sN + y * cN, p[2] / KK]; };

/* ==================== 1. Körper ==================== */
const SR = V.e([...(S.schwanzrichtung || [-.985, .17]), 0]).slice(0, 2), HD = S.halsdick || 1;
const ACHSE = [...(S.achse || [[-14.5, 14.4, 1.7, 2.3, 2.7], [-11.2, 13.9, 3.6, 4.4, 5.0], [-6.6, 13.5, 5.8, 6.8, 7.2], [-1, 13.6, 7.1, 7.9, 8.2], [4.6, 14.5, 7.1, 8.0, 7.9], [9.2, 17.3, 5.7, 6.6, 6.4], [12.1, 21.6, 3.6, 3.9, 4.0], [13.3, 25.8, 2.6, 2.7, 2.8]]), [KM[0] - .7, KM[1] - 1.0, 2.6 * KK * HD, 2.6 * KK * HD, 2.6 * KK * HD]].map((a, i) => { const k = i === 6 ? .45 : i === 7 ? .82 : 0; return [a[0] + LE[0] * k, a[1] + LE[1] * k, ...a.slice(2).map(x => x * (i < 6 ? BR : 1))]; });
const A5 = ACHSE[5], SK = { HUEFTE: [-1.5, 12.5], KNIE: [.6, 9.6, 3.7], FERSE: [-2.6, 5.3, 3.4], FUSS: [.2, .45, 3.4], HALS_A: [A5[0] - .4, A5[1] - .2], HALS_TA: [.55, .84], HALS_H: W([5.5, 31.9, 0]).slice(0, 2), HALS_TH: [.30, .95], SCHWANZ: [ACHSE[0][0] + .6, ACHSE[0][1] + .1], KIEFER: W([7.4, 32.1, 0]).slice(0, 2), SCHNABEL: W([15, 31.6, 0]).slice(0, 2), ACHSE: ACHSE.map(a => a.slice(0, 2)), ...S.sk };
const { lage, rumpf: rumpf0 } = B.achse(ACHSE), FLA = S.flanke === null ? null : { m: [.5, 12.2, 3.6], r: [11.5, 5.8, 5.6], ...S.flanke };
const rumpf = p => { let d = rumpf0(p); if (FLA) d = weich(d, kugel([p[0], p[1], Math.abs(p[2])], FLA.m, FLA.r.map(x => x * BR), FLA.w || .04), 2.2); return d; };
/* Schnabel im Kopfmaß aus Tabellen, t 0 am Ansatz (unter den Federn) bis 1 an der Spitze */
const SB = { x: 9.0, lang: 7.0, ab: 9.7, rund: .86, eck: .82, kante: [[0, 0], [.35, -.62], [.75, -1.05], [1, -1.35]], oben: [[0, 2.15], [.15, 1.8], [.38, 1.05], [.62, .60], [.85, .46], [1, .34]], unten: [[0, .95], [.3, .62], [.7, .36], [1, .22]], breit: [[0, 1.3], [.3, 1.2], [.6, 1.32], [.82, 1.42], [1, 1.3]], ...S.schnabelform };
const zu = t => t <= SB.rund ? 1 : Math.sqrt(Math.max(0, 1 - ((t - SB.rund) / (1 - SB.rund)) ** 2)), [gK, gO, gU, gB] = [SB.kante, SB.oben, SB.unten, SB.breit].map(glatt);
const SX = t => SB.x + SB.lang * t, tvon = x => klemm((x - SB.x) / SB.lang), kante = t => 32 + gK(t), first = t => kante(t) + gO(t) * (.12 + .88 * zu(t)), kinn = t => kante(t) - .012 - gU(t) * zu(Math.min(1, t / .97)), halb = t => gB(t) * zu(t) + .015;
SK.SPITZE ||= W([SX(1), kante(1), 0]).slice(0, 2); /* Schnabelspitze, für Fische im Schnabel */
const AB = SB.ab, WK = S.winkel || 9.2, VORN = AB + .85, AO = S.augenort || [7.5, 34.1];
/* Kopf: runder Schädel, volle Wangen, Übergang zum Schnabel in dessen Breite */
const kopf0 = S.schaedel ? p => S.schaedel(p, { kugel, kegel, weich, KB, gB }) : p => { const q = [p[0], p[1], Math.abs(p[2])], b = KB;
  let d = kugel(p, [6.2, 33.75, 0], [3.75, 3.25, 2.85 * b], -.08); d = weich(d, kugel(p, [6.4, 32.0, 0], [3.45, 2.9, 3.0 * b], -.05), 1.4); d = weich(d, kugel(p, [8.2, 32.7, 0], [2.3, 2.0, 1.9 * b], -.4), 1.5);
  d = weich(d, kegel(p, [8.6, 32.35, 0], [SB.ab + .1, 32.25, 0], 1.75, Math.max(.7, gB(.1) * .98))[0], .9);
  for (const k of S.kopfkugeln || []) d = weich(d, kugel(k.m[2] ? q : p, k.m, k.r, k.w || 0), k.k || 1.2);
  return -weich(-d, kugel(q, [AO[0] + .25, AO[1] - .05, 3.05 * b], [1.2, .75, .75], 0), .6); };
/* der Schädel endet kurz hinter dem Schnabelansatz, weiter vorn wüchsen keine Federn und die nackte Haut schaute heraus */
const kopf = p => { const l = L(p), d = kopf0(l), v = AB + .55 - l[0]; return KK * (v > 3 ? d : -weich(-d, v, .5)); };
const KU = (S.kuppeln || []).map(k => ({ w: 0, ...k })), inKuppel = (l, r = 1) => KU.some(k => kugel(l, k.m, k.r.map(x => x * r), k.w) < 0);
const bein = (p, s) => kegel(p, [SK.KNIE[0] - .6, SK.KNIE[1] + .4, SK.KNIE[2] * s * .92], [SK.FERSE[0] + .3, SK.FERSE[1] + .5, SK.FERSE[2] * s], (S.schenkel || 2.0), .72 * (S.lauf || 1));
const HY = KM[1] - 6.2 * KK, genau = p => { let d = rumpf(p); if (p[1] > HY && p[0] > KM[0] - 8 * KK) d = weich(d, kopf(p), 1.6); if (p[1] < SK.KNIE[1] + 4) for (const s of [1, -1]) d = weich(d, bein(p, s)[0], 1.3); return d; };
const zM = Math.max(...ACHSE.map(a => a[4]), FLA ? FLA.m[2] + FLA.r[2] * BR : 0) + 1.5, xM = Math.max(KM[0] + 5.5 * KK, ...ACHSE.map(a => a[0] + 6)), yU = Math.max(.8, Math.min(SK.FERSE[1] - 1.2, ...ACHSE.map(a => a[1] - a[3] - 1)));
const KISTE = [[ACHSE[0][0] - 3.5, xM], [yU, KM[1] + 6 * KK + (S.haube || 0)], [-zM, zM]], { feld, normal } = B.feld(genau, KISTE);
const bogen = B.bogen(SK);
/* Mundspalt im Kopfmaß: vom Schnabelansatz zum Winkel */
const TA_ = tvon(AB), SPALT = [...[3, 2.5, 2, 1.6, 1.3, 1, .7, .4].map(k => k * Math.max(.06, TA_)).map(t => [SX(t), kante(t)]), [WK, 31.95], [WK - 1.5, 31.7]].filter((a, i, S_) => !i || a[0] < S_[i - 1][0]);
const spaltL = x => { if (x >= SPALT[0][0]) return SPALT[0][1]; for (let i = 1; i < SPALT.length; i++) if (x >= SPALT[i][0]) { const a = SPALT[i], b = SPALT[i - 1]; return mi(a[1], b[1], (x - a[0]) / (b[0] - a[0])); } return SPALT.at(-1)[1]; };
const WINKEL = W([WK, spaltL(WK), 0])[0], spalt = X => { let x = 6.2 + (X - KM[0]) / KK; for (let i = 0; i < 4; i++) x = 6.2 + ((X - KM[0]) / KK + (spaltL(x) - 33.4) * sN) / cN; return W([x, spaltL(x), 0])[1]; };
const WEICH = .6, kiefer = (x, unten, dy = 0) => { const g = auf(WK - 1.4, WK, x), t = klemm((x - WK) / WEICH), r = .5 * Math.sqrt(1 - (1 - t) ** 2), n = auf(1.0, 0, dy); return unten ? g * mi(1, .5 + r, n) : g * (.5 - r) * n; };
const HA = SK.HALS_A, HT = SK.HALS_TA;
function knochen(p, seite) {
  if (p[1] < SK.KNIE[1] + 2 && Math.abs(p[0] - SK.KNIE[0]) < 7) { const s = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, s); if (d < .4 && (t > .3 || rumpf(p) > .2)) return [0, s > 0 ? 8 : 9, auf(.1, .6, t)]; }
  /* vor dem Halsansatz (quer zur Halsrichtung gemessen) ist alles Rumpf */
  const vor = (p[0] - HA[0]) * HT[0] + (p[1] - HA[1]) * HT[1], l = L(p), amKopf = kopf(p) < 1.6;
  if (vor < -2.6 && !amKopf) return p[0] < SK.SCHWANZ[0] + 1 ? [0, 10, auf(SK.SCHWANZ[0] + 1, SK.SCHWANZ[0] - 1, p[0])] : [0, 0, 0];
  let b = 0, d = 1e9; for (let i = -12; i <= 60; i++) { const t = i / 48, c = t < 0 ? V.p([...HA, 0], [...HT, 0], t * 6) : t > 1 ? V.p([...SK.HALS_H, 0], [...SK.HALS_TH, 0], (t - 1) * 5) : bogen(t), e = Math.hypot(p[0] - c[0], p[1] - c[1]); if (e < d) { d = e; b = t; } }
  const starr = auf(1.4, .5, kopf(p)) * auf(28.4, 31.2, l[1] + .7 * (l[0] - 6)); b = Math.max(klemm(b) * .92, starr); const k = klemm(b) * 6, i = Math.min(5, Math.floor(k));
  if (k > 5.9 && l[0] > WK - 2) { const dy = l[1] - spaltL(l[0]), u = seite === undefined ? dy < 0 : seite < 0; return [6, 7, kiefer(l[0], u, Math.abs(dy)) * auf(5.9, 6, k) * auf(29, 30.4, l[1] + .4 * (l[0] - 8))]; }
  return [i, i + 1, k - i];
}
const K = { SK, WINKEL, spalt, kiefer, feld, normal, rumpf, kopf, bein, lage, knochen, bogen, KISTE };

/* ==================== 2. Kopf: Auge, Schnabel, Mund, Lidring (alles im Kopfmaß, gitter setzt um) ==================== */
const LIPPE = S.lippe || [96, 78, 36], SF = S.schnabelfarbe || (({ t }) => t > .93 ? [40, 38, 32] : V.mi([196, 176, 52], [178, 168, 66], t));
function auge(feld, normal) { const [x, y] = W([...AO, 0]); let z = 6; while (feld([x, y, z]) > 0 && z > 0) z -= .01; const n = normal([x, y, z]), N = V.e([n[0] * .62 + .22, n[1] * .35 - .02, n[2]]), r = S.auge || .56; return { ort: [x, y, z + .10], n: N, m: V.p([x, y, z + .10], N, -.80 * r), r, iris: S.iris || [58, 34, 20], pupille: S.pupille || .62, ...S.augeextra }; }
const obB = x => halb(tvon(x)), unB = x => halb(tvon(x)) * .93;
function schnabel(feld, normal) {
  const M = { P: [], N: [], C: [], K: [], D: [] }, G = B.gitter(M), EK = SB.eck, fein = i => 1 - (1 - i) ** 1.6;
  const gitter = (P, w, farbe, kn, zu) => G(P.map(W), w, (p, i) => farbe(P[i], i), kn, i => W(zu(i)));
  { const P = [], w = 33, H = 64, m = []; for (let i = 0; i < H; i++) { const t = fein(i / (H - 1)), f = first(t), k = kante(t), b = halb(t); for (let j = 0; j < w; j++) { const a = Math.PI * j / (w - 1), s = Math.sin(a), c = Math.cos(a); P.push([SX(t), mi(k, f, s ** .95), b * Math.sign(c) * Math.abs(c) ** EK]); m.push([SX(t) - .01, mi(k, f, .2), 0]); } }
    gitter(P, w, (p, i) => { const a = Math.PI * (i % w) / (w - 1); return SF({ t: fein(Math.floor(i / w) / (H - 1)), h: Math.sin(a), oben: true, w: Math.abs(Math.cos(a)) }); }, 6, i => m[i]); }
  { const P = [], w = 19, H = 44, m = []; for (let i = 0; i < H; i++) { const t = fein(i / (H - 1)) * .97, o = kante(t) - .012, k = kinn(t), b = halb(t) * .93; for (let j = 0; j < w; j++) { const a = Math.PI * j / (w - 1); P.push([SX(t), mi(o, k, Math.sin(a) ** .85), b * Math.cos(a)]); m.push([SX(t), o + .02, 0]); } } gitter(P, w, (p, i) => { const a = Math.PI * (i % w) / (w - 1); return SF({ t: fein(Math.floor(i / w) / (H - 1)) * .97, h: Math.sin(a), oben: false, w: Math.abs(Math.cos(a)) }); }, 7, i => m[i]); }
  const lippe = (x, unten) => { let z = 4.5; const y = spaltL(x); while (feld(W([x, y, z])) > 0 && z > .2) z -= .01; return mi(z, unten ? unB(x) : obB(x), auf(AB - .5, AB + .35, x)); };
  for (const s of [1, -1]) { const H = 41, w = 11, P = [], m = [], kn = []; for (let i = 0; i < H; i++) { const e = i / (H - 1) * 2 - 1, u = e > 0, t = Math.abs(e), x = WK + (VORN - WK) * t ** 1.4, an = Math.PI / 2 * (1 + Math.sign(e) * auf(0, .7, x - WK)), y = spaltL(x), z = lippe(x, u), nn = V.e(V.mi(normal(W([x, y, z])), [0, 0, 1], auf(AB - .5, AB + .35, x))), r = mi(.06, .05, auf(0, .7, t)) * Math.sqrt(Math.max(.004, 1 - t ** 6)), auss = [Math.cos(an) * .12 - Math.sin(an), Math.cos(an), 0], A = V.e(V.p(auss, nn, -V.k(auss, nn))), c = V.p(V.p([x, y, z], nn, .035 * (1 - .6 * auf(AB - .8, AB - .3, x))), A, r * .7);
      for (let j = 0; j < w; j++) { const a = 2 * Math.PI * j / (w - 1), p = V.p(V.p(c, A, r * Math.cos(a)), nn, r * .8 * Math.sin(a)); P.push([p[0], p[1], s * p[2]]); m.push([c[0], c[1], s * c[2]]); kn.push(6 + kiefer(x, u)); } } gitter(P, w, (p, i) => { const e = Math.abs(Math.floor(i / w) / (H - 1) * 2 - 1); return V.mi(LIPPE, SF({ t: TA_, h: 0, oben: true, w: 1 }), auf(.35, .8, e)); }, kn, i => m[i]); }
  for (const u of [false, true]) { const H = 26, w = 13, P = [], m = [], kn = [], hinten = WK - 1.4, vorn = SX(.93); for (let i = 0; i < H; i++) { const x = mi(hinten, vorn, i / (H - 1)), y = x > SB.x + .2 ? kante(tvon(x)) : spaltL(x), z = x < WK ? lippe(WK, u) * Math.sqrt(klemm((x - hinten) / (WK - hinten))) : x > VORN ? (u ? unB(x) : obB(x)) * .94 : lippe(x, u) * .985;
      for (let j = 0; j < w; j++) { const q = j / (w - 1) * 2 - 1, wo = .22 * (1 - q * q) * auf(hinten, WK, x) * (u ? mi(1, .2, auf(WK, AB, x)) : 1) * auf(vorn, AB + 1.5, x); P.push([x, y + (u ? -.8 * wo : wo), z * q]); m.push([x, y + (u ? -3 : 3), 0]); { const xi = x - .8 * (1 - q * q); kn.push(6 + (xi < WK ? .5 : kiefer(xi, u))); } } }
    gitter(P, w, p => V.mi([52, 30, 30], S.rachen || [150, 96, 84], auf(WK - .5, AB, p[0]) * auf(SX(.95), SX(.5), p[0])), kn, i => [P[i][0], P[i][1] + (u ? -6 : 6) - (u ? -3 : 3), 0]); }
  /* Zunge */ { const H = 12, w = 9, P = [], m = []; for (let i = 0; i < H; i++) { const t = i / (H - 1), x = mi(WK, SX(.72), t), b = .55 * halb(tvon(x)) * Math.sqrt(Math.max(0, 1 - t ** 5)) + .01, y = (x > SB.x + .2 ? kante(tvon(x)) : spaltL(x)) - .06; for (let j = 0; j < w; j++) { const a = Math.PI * j / (w - 1); P.push([x, y + .08 * Math.sin(a) - .03, b * Math.cos(a)]); m.push([x, y - .5, 0]); } } gitter(P, w, p => V.mi([90, 50, 48], S.zunge || [170, 116, 104], auf(WK, AB, p[0])), 7, i => m[i]); }
  /* Höcker, Stirnplatte: glatte Haut am Schädel */
  for (const k of KU) { const P = [], w = 29, H = 21, c = Math.cos(k.w), s = Math.sin(k.w); for (let i = 0; i < H; i++) for (let j = 0; j < w; j++) { const a = Math.PI * i / (H - 1), b = 2 * Math.PI * j / (w - 1), q = [Math.cos(a) * k.r[0], Math.sin(a) * Math.cos(b) * k.r[1], Math.sin(a) * Math.sin(b) * k.r[2]]; P.push([k.m[0] + q[0] * c - q[1] * s, k.m[1] + q[0] * s + q[1] * c, (k.m[2] || 0) + q[2]]); } gitter(P, w, p => typeof k.farbe === "function" ? k.farbe(p) : k.farbe, 6, () => k.m); }
  /* Lider: schmaler Hautring */
  const A = auge(feld, normal), f0 = A.r / 1.06; for (const s of [1, -1]) { const n = [A.n[0], A.n[1], s * A.n[2]], X = V.e(V.x([0, 1, 0], n)), Y = V.x(n, X), vs = Math.sign(X[0]), w = 12, H = 57, P = [], m = [], f = []; for (let i = 0; i < H; i++) { const a = 2 * Math.PI * i / (H - 1), si = Math.sin(a), co = Math.cos(a), o1 = auf(-.05, .6, si), d = V.m(V.p(V.m(X, co * .80), Y, si * mi(.76, .66, auf(-.2, .4, si)) - co * vs * .04), f0), rho = V.l(d), h = Math.sqrt(Math.max(.01, A.r ** 2 - rho ** 2)), c = [A.m[0], A.m[1], s * A.m[2]], e = V.e(d); for (let j = 0; j < w; j++) { const t = j / (w - 1), br = mi(.24, .20, o1) * f0 * (S.ringbreit || .7), k = klemm(t / .5), aus = t < .55 ? br * k / 1.1 : br * (1 + (t - .55) * 2.2), hoch = Math.max(h - .06, t < .1 ? 0 : .80 * A.r - .06) + .08 * Math.sin(Math.PI * .5 * Math.min(1, k * 1.6)); let p = V.p(V.p(c, e, rho + aus), n, hoch); if (t > .6) { let g = [p[0], p[1], Math.abs(p[2])]; for (let q = 0; q < 3; q++) g = V.p(g, normal(g), -feld(g) + .05); g[2] *= s; p = V.mi(p, g, auf(.7, 1.0, t)); } if (t > .1 && t < .7) { const g = [p[0], p[1], Math.abs(p[2])], d = .03 - feld(g); if (d > 0) { const q = V.p(g, normal(g), d); q[2] *= s; p = q; } } P.push(p); m.push(c); const ring = S.ring || [26, 24, 22]; f.push(t > .72 ? V.mi(ring, S.ringaussen || V.m(ring, .8), auf(.72, 1, t)) : t < .12 ? [18, 17, 19] : V.mi(ring, V.m(ring, .8), o1 * .6)); } } G(P, w, (p, i) => f[i], 6, i => m[i]); }
  return M;
}
const imSchnabel = l => { if (l[0] < AB) return false; const t = tvon(l[0]); return l[0] > VORN || l[1] < first(t) - .02 && l[1] > kinn(t) + .02 && Math.abs(l[2]) < halb(t) + .04; };
const kahl = (p, A) => { if (kopf(p) > 1) return false; const l = L(p); return Math.hypot(p[0] - A.ort[0], p[1] - A.ort[1], Math.abs(p[2]) - A.ort[2]) < A.r * 1.06 || imSchnabel(l) || inKuppel(l) || l[0] > WK - .1 && Math.abs(l[1] - spaltL(l[0])) < .09 || !!S.kahl?.(l, p); };

/* ==================== 3. Kleingefieder ==================== */
/* wo auf dem Vogel: u Lage auf der Achse (0 Schwanz, 8 Kopf), v 1 Rücken bis -1 Bauch, bein 0 bis 1 */
const FL_ = S.federn || 1;
function wo(p) { const s = lage(p), x = p[0] - s.c[0], y = p[1] - s.c[1], b = x * s.n[0] + y * s.n[1], r = Math.hypot(b, p[2]) || 1, se = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, se), amBein = p[1] < SK.KNIE[1] + 1.2 ? auf(.6, .1, d) * auf(-.3, .4, rumpf(p)) : 0, l = L(p); return { u: s.u, v: b / r, bein: amBein, t, kopf: auf(1.1, .2, kopf(p)) * auf(29.8, 31.2, l[1] + .3 * (l[0] - 6)), s, l }; }
const SCHN = W([AB, 32.4, 0]);
const laenge = (p, n, A) => { const w = wo(p), l = w.l, schn = Math.hypot(p[0] - SCHN[0], p[1] - SCHN[1], p[2]) / KK; let Le = linear([[0, 2.6], [1.5, 2.7], [3, 2.5], [4.5, 1.85], [5.5, 1.35], [6.4, 1.02], [7.2, .86], [8, .82]], w.u) * FL_; Le = mi(Le, linear([[0, .32], [1.6, .42], [3, .62], [4.4, .85], [8, 1.2]], schn) * (S.kopffedern || 1), w.kopf); Le = mi(Le, mi(2.0, 1.1, w.t), w.bein); Le = mi(Le, Math.min(Le, .45), auf(WK - .3, WK + .4, l[0]) * auf(.1, .4, spaltL(l[0]) - l[1]) * auf(28.5, 29.5, l[1])); if (inKuppel(l, 1.6)) Le = Math.min(Le, .4); if (S.laenge) Le = S.laenge({ p, l, u: w.u, v: w.v, kopf: w.kopf, L: Le }) ?? Le; const a = Math.hypot(p[0] - A.ort[0], p[1] - A.ort[1], Math.abs(p[2]) - A.ort[2]); return mi(Math.min(Le, .34), Le, auf(.8, 1.8, a)); };
const abstand = p => p[1] < SK.KNIE[1] - 1 && bein(p, p[2] < 0 ? -1 : 1)[0] < .4 ? .22 : mi(.262, .175, auf(1.5, .4, kopf(p)));
function strich(p, n, A) {
  const w = wo(p), s = w.s, l = w.l; let d = V.m(s.t, -1); if (w.kopf > 0) { const q = W([AB + .8, 32.5, 0]), x = V.e([p[0] - q[0], p[1] - q[1], p[2]]); d = V.e(V.mi(d, V.p(x, [-.1, -.25, 0]), w.kopf)); }
  if (w.bein > 0) { const se = Math.sign(p[2] || 1); d = V.mi(d, V.e(V.p([SK.FERSE[0], SK.FERSE[1], SK.FERSE[2] * se], [SK.KNIE[0], SK.KNIE[1], SK.KNIE[2] * se], -1)), w.bein); d = V.p(d, [-.1, -.7, 0], w.bein * auf(.1, .8, w.t)); }
  if (S.strich) d = S.strich({ p, l, u: w.u, v: w.v, kopf: w.kopf, d }) || d;
  const e = [p[0] - A.ort[0], p[1] - A.ort[1], p[2] - Math.sign(p[2] || 1) * A.ort[2]], le = V.l(e); d = V.p(V.e(d), V.e(e), .8 * auf(1.7, .7, le) * auf(.75, .1, e[1] / le)); d = V.e(V.p(d, n, -V.k(d, n)));
  const dy = l[1] - spaltL(l[0]); if (l[0] > WK - .5 && l[0] < AB + .1 && Math.abs(dy) < .8) { const weg = V.p([0, Math.sign(dy), 0], n, -n[1] * Math.sign(dy)), e2 = V.e(weg), hin = V.k(d, e2); if (hin < .12) d = V.p(d, e2, (.12 - hin) * auf(.8, .3, Math.abs(dy))); }
  return V.e(d);
}
function farbe(p, n, A, zz) {
  const w = wo(p), r = rausch(p[0] * .8 + 9, p[1] * .8, p[2] * .8 + 40), z = zz(), a = L(A.ort), x = w.l[0] - a[0], y = w.l[1] - a[1];
  const teil = w.kopf > .5 ? "kopf" : w.bein > .35 ? "hose" : w.u > 6 ? "hals" : w.v < -.25 && w.u < 1.7 ? "steiss" : w.v > .3 - .12 * auf(5, 7, w.u) ? "ruecken" : "unten";
  return S.farbe({ teil, p, x, y, l: w.l, u: w.u, v: w.v, z, r, zz, t: w.t, q: Math.abs(p[2]) / KK, mitte: auf(.2, -.55, w.v) });
}
/* Ober- und Unterschwanzdecken, dazu eigene Federn der Art */
const TS = V.e([...SR, 0]), OS = [-TS[1], TS[0], 0];
function reihen(feld, normal) {
  const R = [], haft = p => { for (let i = 0; i < 6; i++) p = V.p(p, normal(p), -feld(p) * .8); return p; }, OB = V.m(OS, -1);
  const lege = (x, y, z, Le, unten, spreiz, f) => { let p = haft([x, y, z]); const n0 = V.e(V.p(V.m(OB, unten ? -1 : 1), [0, 0, z * .28])), d = V.e(V.p(V.p(TS, OB, unten ? -.04 : .02), [0, 0, z * spreiz])), n = V.e(V.p(n0, d, -V.k(n0, d))); R.push([p, { d, n, L: Le, fall: 0, f }]); };
  let k = 0; const z1 = () => (++k * .6180339) % 1, SW = SK.SCHWANZ, SD = S.schwanzdecken || 1, A0 = ACHSE[0];
  const o = (teil, x, z) => ({ teil, p: [x, SW[1], z], x: -20, y: -15, l: [-10, 10, z], u: .4, v: teil === "steiss" ? -.9 : .9, z: z1(), r: z1(), zz: z1, t: 0, q: Math.abs(z), mitte: teil === "steiss" ? 1 : 0 });
  for (let r = 0; r < 7; r++) for (let i = 0; i < 7; i++) { const z = (i - 3.25 + (r % 2) * .5) * .62; lege(SW[0] + .1 + r * .72, SW[1] - A0[3] - .4, z * BR, (5.0 - r * .25) * SD, true, .05, S.farbe(o("steiss", SW[0] + r * .7, z))); }
  for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) { const z = (i - 3 + (r % 2) * .5) * .6; lege(SW[0] + .2 + r * 1.0, SW[1] + A0[2] + .6, z * BR, (3.8 - r * .3) * SD, false, .05, S.farbe(o("buerzel", SW[0] + r, z))); }
  if (S.zusatz) R.push(...S.zusatz({ W, L, V, KK, normal, feld, haft, wurf: z1, SK, mi, auf }).map(([p, f]) => { const d = V.e(f.d), n = V.e(V.p(f.n, d, -V.k(f.n, d))); return [p, { fall: 0, ...f, d, n }]; }));
  return R;
}

/* ==================== 4. Flügel und Schwanz ==================== */
const FR = V.e([...(S.flrichtung || [-1, .012]), 0]).slice(0, 2), ACHSE0 = S.bug || [8.6, 17.3], AD = FR, AN = [FR[1], -FR[0]], FZ = S.flz || .82, FH = S.flhoch || 1, FBR = (S.flbreit || 1) * BR, FB = S.fbreit || .78;
/* Hülle des angelegten Flügels: Mitte, halbe Höhe, halbe Breite entlang der Achse (u nach hinten) */
const HM = S.hm || [[-4, .1], [2, 0], [8, .1], [14, -.2], [19, -.9], [24, -1.7], [32, -2.9], [40, -3.6]], HH = (S.hh || [[-5, 1.6], [-3, 2.5], [-1, 3.3], [1, 3.8], [3, 4.2], [6, 4.5], [9, 4.5], [14, 4.2], [18, 3.3], [22, 1.9], [27, .75], [40, .5]]).map(a => [a[0], a[1] * FH]), HB = (S.hb || [[-5, 2.6], [-3.5, 3.6], [-2, 4.9], [0, 6.3], [2, 7.3], [5, 8.2], [9, 8.6], [13, 8.0], [17, 6.4], [21, 4.1], [25, 2.2], [32, 1.2], [40, 1.0]]).map(a => [a[0], a[1] * FBR]);
const { quer } = Greif3d.huellen({ ACHSE0, AD, AN, HM, HH, HB }), AL = S.arm || .84, HX = -2, HYY = 19 * AL, HANDG = [HX, HYY], SPITZE = [.2, HYY + 8 * AL], PLF = S.hand || 1, TF = S.tief || .62;
const FEDERN = (() => {
  const F = [], neu = (g, i, f, z, o, Be, extra = {}) => F.push({ g, i, f, z, o, B: Be * FB, ...extra });
  const arm = f => { const T = [[-.6, 19.1], [1.4, 14.4], [2.6, 9.3], [2.8, 5], [2.4, .8]], u = f * 4, i = Math.min(3, Math.floor(u)), t = u - i; return [mi(T[i][0], T[i + 1][0], t) * mi(1, TF, .5), mi(T[i][1], T[i + 1][1], t) * AL]; }, vorn = Y => Y < HYY ? mi(-1.5, -2.8, auf(0, 12 * AL, Y)) : mi(-2.8, -.2, (Y - HYY) / (9 * AL));
  /* spitze Hand: die äußersten zwei Schwingen sind die längsten */
  const PL = S.hand10 || [10.0, 10.5, 11.3, 12.4, 13.7, 15.1, 16.6, 18.0, 19.0, 19.2], PW = S.handwinkel || [8, 13, 19, 26, 34.5, 43.5, 53, 62, 70.5, 78], FI = S.finger || 0;
  for (let i = 0; i < 10; i++) { const f = i / 9, zt = (S.zu10 || [24.6, 25.6, 26.6, 27.6, 28.6, 29.6, 30.6, 31.6, 32.4, 32.0])[i] * FZ; neu(0, i, f, { a: [mi(9, 6, f) * FZ, mi(-1.6, -2.8, f) * FH], b: [zt, quer(zt, mi(.55, .15, f))], h: .02 + .02 * f, k: S.spitzenlage ?? -1.1 }, { p: [mi(HANDG[0] + 1.0, SPITZE[0], f), mi(HANDG[1] + .9, SPITZE[1], Math.pow(f, .85))], w: PW[i], L: PL[i] * PLF, h: -.035 * i }, i > 9 - FI ? 1.4 : 1.55, { finger: i > 9 - FI ? 1 : 0, weit: i > 9 - FI ? 1.5 : 1.42 }); }
  const NA = 13; for (let i = 0; i < NA; i++) { const f = i / (NA - 1), s = auf(.62, 1, f), zt = (mi(21.5, 27.8, auf(0, .62, f)) - 4.0 * s) * FZ + .3 * wuerfel(i, 1); neu(i > 9 ? 6 : 1, i, f, { a: [mi(5, 9.5, f) * FZ, quer(8 * FZ, mi(-.52, .85, f) + .2 * auf(.7, 1, f))], b: [zt, quer(zt, mi(-.62, 1.15, Math.pow(f, .9)) + .28 * auf(.72, 1, f))], h: .14 + .011 * i }, { p: arm(f), w: mi(9, -6, f), L: (mi(18.6, 18.0, f) - 3.0 * s + .6 * Math.sin(Math.PI * f)) * TF, h: .02 + .03 * i }, i > 9 ? 1.95 : 1.65); }
  for (let i = 0; i < 10; i++) { const f = i / 9; neu(2, i, f, { a: [mi(4.6, 3.4, f) * FZ, mi(-2.1, -3.0, f) * FH], b: [mi(14.5, 12.8, f) * FZ, mi(-2.2, -2.9, f) * FH], h: .28 }, { p: [mi(HANDG[0] + .3, SPITZE[0] - .4, f), mi(HANDG[1] + .6, SPITZE[1] - .4, f)], w: mi(14, 76, Math.pow(f, 1.1)), L: mi(7.0, 6.4, f) * mi(TF, 1, .25), h: .28 }, 1.15, { art: 1 }); }
  for (let i = 0; i < 3; i++) neu(5, i, i / 2, { a: [3.0 * FZ, (-2.4 - .1 * i) * FH], b: [(10 - 1.7 * i) * FZ, (-2.8 - .1 * i) * FH], h: .34 + .05 * i }, { p: [-2.2, HYY + .6 + .3 * i], w: 60 + 7 * i, L: (6.2 - 1.1 * i) * mi(TF, 1, .3), h: .4 + .06 * i }, .9);
  const reihe = (n, art, z0, z1, bo, L0, Be, vo, ho) => { for (let i = 0; i < n; i++) { const k = art * 17 + i, f = klemm((i + (art % 2) * .5) / (n - .5)), r = arm(f), x = mi(r[0], vorn(r[1]), vo), L1 = L0 * mi(FZ, 1, .3) * (1 + .08 * wuerfel(k, 2)), zt = (mi(z0, z1, f) + bo * Math.sin(Math.PI * f) + .36 * wuerfel(k, 3) + (art > 3 ? 1.3 * Math.pow(1 - f, 3) : 0)) * FZ, a = mi(-.60, .86, f) + .035 * wuerfel(k, 4); neu(2, i, f, { a: [zt - L1, quer(Math.max(1, zt - L1), a * .98)], b: [zt, quer(Math.max(1, zt), a)], h: .28 + .05 * (art - 2) }, { p: [x, mi(r[1], r[1] * 1.03, vo)], w: mi(10, -6, f) + 3 * wuerfel(k, 5), L: L0 * mi(1, .84, auf(.7, 1, f)) * (1 + .05 * wuerfel(k, 6)) * TF * 1.08, h: ho + .012 * i }, Be * (1 + .12 * wuerfel(k, 7)) * 1.15, { art, weit: 1.7 - .06 * art }); } };
  reihe(11, 2, 15.4, 20.4, .6, 8.2, .95, .08, .46);
  reihe(9, 3, 12.0, 16.4, .7, 6.0, 1.05, .30, .60);
  reihe(8, 4, 9.4, 12.9, .65, 4.8, 1.05, .46, .66); reihe(8, 5, 7.1, 9.9, .55, 4.2, 1.0, .585, .61); reihe(8, 6, 5.1, 7.3, .45, 3.7, .95, .71, .56); reihe(8, 7, 3.5, 5.0, .4, 3.2, .9, .835, .51); reihe(8, 8, 2.0, 2.9, .3, 2.8, .85, .96, .46);
  for (let r = 0; r < 5; r++) for (let i = 0; i < 14; i++) { const f = i / 13, a = arm(f), x = mi(a[0], vorn(a[1]), [.05, .28, .48, .68, .88][r]); neu(3, i, f, { a: [mi(5, 9, f) * FZ, mi(-2.2, 3.0, f) * FH], b: [mi(10, 14, f) * FZ, mi(-2.2, 3.0, f) * FH], h: .06 }, { p: [x, a[1]], w: mi(10, -6, f), L: [6.6, 5, 4.2, 3.8, 3.1][r] * TF * 1.1, h: -.24 - .07 * r }, 1.45 - .07 * r, { art: r, unter: 1 }); }
  for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) { const f = i / 9; neu(3, i, f, { a: [mi(5, 4, f) * FZ, mi(-2.2, -3.0, f) * FH], b: [mi(12, 10, f) * FZ, -2.7 * FH], h: .05 }, { p: [mi(HANDG[0] + .3 - r * .6, SPITZE[0] - .3 - r * .2, f), mi(HANDG[1] + .5, SPITZE[1] - .3, f)], w: mi(14, 76, Math.pow(f, 1.1)), L: mi([6.6, 4.6, 3.0][r], [5.4, 3.7, 2.6][r], f) * mi(TF, 1, .3), h: -.42 - .07 * r }, 1.25, { art: 5 + r, unter: 1 }); }
  return F;
})();
/* Schulterfedern: lange Lage über dem Flügel. S.schulter Längenfaktor */
const SCHULTER = (() => { const Sc = [], SL_ = S.schulter || 1; for (let r = 0; r < 8; r++) for (let i = 0; i < 5; i++) { const k = r * 11 + i, f = (i + (r % 2) * .5) / 4.5, Le = [3.6, 4.4, 5.4, 6.6, 7.8, 9.0, 10.2, 11.8][r] * (1 + .05 * wuerfel(k, 12)) * SL_, zt = Math.max(Le * .55, [2.4, 4.6, 7.0, 9.6, 12.4, 15.2, 18.6, 22.6][r] * SL_ * (FZ / .82) - [.2, .4, .6, .8, 1.0, 1.4, 2.0, 2.6][r] * (f * 2 - 1) ** 2 + .35 * wuerfel(k, 11)), a = mi(1.50, [.45, .32, .20, .10, .04, .04, .12, .25][r] + (S.schultertief || 0), f) + .03 * wuerfel(k, 13); Sc.push({ a: [zt - Le, quer(Math.max(0, zt - Le), a + .03)], b: [zt, quer(Math.max(0, zt), a - .02)], h: [.42, .62, .74, .80, .82, .82, .80, .76][r] - .012 * i, B: [1.1, 1.25, 1.4, 1.5, 1.55, 1.55, 1.5, 1.4][r] * (1 + .06 * wuerfel(k, 14)) * (S.schulterbreit || 1), r, i }); } return Sc; })();
/* Bürzel: Reihen auf der Rumpfoberseite vor dem Schwanz */
const BUERZEL = (() => { const Sc = [], pt = (u, a) => { const c = kurve(ACHSE, Math.max(0, u)), d = kurve(ACHSE, Math.max(0, u) + .02), t = V.e([d[0] - c[0], d[1] - c[1], 0]), n = [-t[1], t[0]], w = Math.min(0, u) * 3, y = (c[2] + .35) * Math.cos(a), z = (c[4] + .25) * Math.sin(a); return [c[0] + n[0] * y - SR[0] * w, c[1] + n[1] * y - SR[1] * w, z]; }; [[2.9, 1.3, 5], [2.0, .4, 5], [1.2, -.7, 4]].forEach(([u0, u1, n], r) => { for (let i = 0; i < n; i++) { const a = ((i + .5) / n * 2 - 1) * 1.05, e = u1 + .15 * a * a; Sc.push({ P: [pt(u0, a), pt((u0 + e) / 2, a * .97), pt(e, a * .9)], w: [[.3, .9, 1], [0, .4, .9], [0, 0, .35]][r], a, r, i, B: 1.5 * BR }); } }); return Sc; })();
const SL = S.schwanz || 9.5, NZ = (S.federzahl || 16) / 2, SCHWANZ = { richtung: [...SR, 0], oben: [SR[1], -SR[0], 0], federn: [...Array(NZ * 2)].map((_, i) => { const s = i % 2 ? 1 : -1, k = Math.floor(i / 2), f = (k + .5) / NZ, da = S.schwanzdach ?? 1; return { s, k, w: [s * f * (S.zu ?? 14), s * f * (S.faecher || 42)], z: s * f * 1.5, dach: [s * f * .8 * da, s * f * .15], hoch: [.4 - k * .05 - f * f * .8 * da - (s > 0 ? .03 : 0), .4 - k * .05 - (s > 0 ? .03 : 0)], L: SL - (S.stufe ?? .16) * k * k + (k === 0 ? S.spiess || 0 : 0), B: (S.schwanzbreit || 1.25) * (k === 0 && S.spiess ? .8 : 1), bi: S.schwanzbiegung ?? .01, zz: (i * .37 + .2) % 1, sw: .010 }; }) };

/* ==================== 5. Beine, Rumpfform im Flug, Verhalten ==================== */
const bf = S.fuss || 1, ld = S.lauf || 1;
const BEIN = { farbe: S.beinfarbe || [214, 98, 40], kralle: S.kralle || [58, 44, 34], knie: .46 * ld, lauf: [.40 * ld, .12, .14], sohle: .30,
  zehen: S.zehen || [[.40, 4.9 * bf], [0, 5.3 * bf], [-.40, 4.2 * bf]], zehR: [.34 * bf, .20 * bf, .05], hinten: S.hinterzehe || [1.2 * bf, .5 * bf], krallen: [.6 * bf, .65 * bf, .6 * bf], krallR: [.15 * bf, .02], befiedert: null, ...(S.schwimmhaut === false ? {} : { schwimmhaut: S.haut ?? .97, hautfarbe: S.hautfarbe || V.m(S.beinfarbe || [214, 98, 40], .86) }), ...S.bein };
const FORM = { schmal: S.schmal || [[.95, .88, .92], [.92, .82, .91], [.90, .76, .89], [.88, .74, .88], [.86, .76, .86], [.84, .80, .84], [.86, .86, .86], [.92, .92, .90], [.98, .98, .96]], beuge: [0, 0, 0, .04, .12, .30, .42, .34, 0], knieFlug: [5.5, 1.4, .30], laufFlug: .3, halsFlug: [.995, .10], kopfFlug: [.98, .10], ...S.form };
/* gerader, schneller Ruderflug ohne Segeln, Hals gestreckt. flug.kopf [vor, hoch, Neigung] schiebt den Kopf aus der Ruhelage nach vorn vor die Brust */
const reich = Math.hypot(SK.HALS_H[0] - HA[0], SK.HALS_H[1] - HA[1]) * (S.halsstreck || 1.06), VH = vhm({
  schlag: 6.2, schlagAbflug: 7.2, schlagRuettel: 7.0, bremsschlag: 7.0, nick: -.03, segeln: 0, V: 980, V2: 900, R: 1500, anstieg: 60, ruettel: { anteil: 0 },
  flug: { hub: [.12, .08, .24], amp: [.46, .60, .42], hand: .06, dreh: [.02, .20], pfeil: [.10, .10], last: [.10, .07], faecher: [.35, .20, .8], bob: .6, kopf: [HA[0] + reich - SK.HALS_H[0], HA[1] + .6 - SK.HALS_H[1], 0] },
  flugfuss: [[-11.5, -1.2, 1.5], [7.0, -9.0, 3.0]], beinMax: 11.0, land: { y: [[0, -3.0, -24], [.11, -4.0], [.24, -3.0], [.42, -1.2], [.65, -.2], [.95, 0]] }, bein: { rast: [.8, 5.2, .5, .7, .4], streck: [-8.0, 3.0, -.8, .4, 1.1] },
  rufen: { offen: .26, takt: .55, n: 4, kehle: .25, kn: .04 },
  putz: { brust: { kd: .25, kn: -1.45, kr: .10, hv: 1.2, hh: -4.2, hs: .5, plust: .25, nick: .03 }, schulter: { kd: 2.1, kn: -.65, kr: .10, hv: -5.0, hh: -5.4, hs: 3.6, plust: .15, nick: 0 }, ruecken: { kd: 2.85, kn: -.45, kr: 0, hv: -7.5, hh: -4.6, hs: 1.6, plust: .2, nick: 0 }, fluegel: { kd: 1.75, kn: -.85, kr: .2, hv: -3.0, hh: -7.4, hs: 4.6, plust: .15, nick: 0, roll: .03, fl: .30 } },
  gang: { schritt: 7, dauer: .42, hub: 1.5, ruck: 0, max: 7, wiegen: 2.6 }, satz: "schwimmer"
}, S.vh || {});
/* Kopf zum Futter: weide auf dem Boden, seihe auf der Wasserlinie. [vor, hoch] des Kopfes im Rumpfmaß, dazu Neigung von Rumpf und Kopf */
{ const zum = (X, Y, n, k) => { const H = SK.HUEFTE, x = X - H[0], y = Y - H[1], c = Math.cos(n), s = Math.sin(n); return [H[0] + x * c + y * s - SK.HALS_H[0], H[1] - x * s + y * c - SK.HALS_H[1], n, k]; }, sp = SB.lang * KK + 3.2 * KK;
  VH.weide ||= zum(HA[0] + Math.sqrt(Math.max(9, (reich * .98) ** 2 - (HA[1] - 2.5 - (sp * .85)) ** 2)) - 1.5, sp * .80 + .2, -.28, -1.0); VH.seihe ||= zum(HA[0] + reich * .72, WL + 2.6 * KK, -.05, -.30); VH.tauchtief ||= KM[1] + 9 - WL; }
const FF = VH.flugfuss[0], HU = SK.HUEFTE, FLUG = { flug: 1, nick: VH.nick, schlank: 1, fl: 1, fr: 1, al: .12, ar: .12, hl: .06, hr: .06, pl: .06, pr: .06, last: .06, faecher: .35, hv: VH.flug.kopf[0], hh: VH.flug.kopf[1], kn: VH.flug.kopf[2] || 0, fuss: [1, -1].map(q => [HU[0] + FF[0], HU[1] + FF[1], FF[2] * q, 0, .8, 2.6]), bodenlos: true };
const WT = S.spann || 45, MY = HA[1] - 1, KFX = SK.HALS_H[0] + VH.flug.kopf[0], KFY = SK.HALS_H[1] + VH.flug.kopf[1] + 1, FLUGBILDER = { unten: [90, -78, [2, MY, 0], WT, FLUG], oben: [90, 78, [2, MY, 0], WT, FLUG], flug: [35, -16, [2, MY, 0], WT, FLUG], flugs: [0, 4, [2, MY, 0], 32, FLUG], flugv: [90, 2, [0, MY + 2, 0], WT, FLUG], foben: [85, 50, [6, MY, 0], 26, FLUG] };
const KV = W([8.6, 32.6, 0]), SE = SK.SCHWANZ, hinten = SE[0] + SR[0] * (SL + (S.spiess || 0)) + .4, vornX = Math.max(W([SB.x + SB.lang, 31, 0])[0] + .4, ...ACHSE.map(a => a[0] + 3)), oben = KM[1] + 3.7 * KK + (S.haube || 0), HS = Math.max(vornX - hinten, oben + 1.5) / 2 * 1.1, SV = [(hinten + vornX) / 2, oben / 2, 0], PF = { ...FLUG };
/* schwimmend: um die Wasserlinie tiefer, alles darunter abgeschnitten */
const NASS = o => ({ bodenlos: true, y: -WL, linie: 0, fuss: [[SK.FUSS[0] - 2, -WL + 1, SK.FUSS[2] * .8, 0, .2, .9], [SK.FUSS[0] + 1, -WL + 1, -SK.FUSS[2] * .8, 0, .2, .9]], ...o }), NV = [SV[0], (oben - WL) / 2, 0];
const BP = VH.putz.brust, BPH = { kd: -BP.kd, kn: BP.kn, hv: BP.hv, hh: BP.hh, hs: BP.hs, lid: .1 };
return {
  saat: 20261231 + (S.saat || 0),
  app: { bau: S.bau || "schwimmer", wl: WL, box: [[hinten, vornX], [-.4, oben]], mitte: [(hinten + vornX) / 2 + 3, MY, 0], stand: [SK.FUSS[0], 0, SK.FUSS[2]], spann: WT, schwanz: SL, wesen: { gleiten: S.gleiten ?? 0, gewichte: S.gewichte || {} } },
  K, auge, schnabel, kahl, GF: { laenge, abstand, strich, farbe, reihen },
  haut: { h: S.masche || .36, tief: p => -.12 - .3 * auf(14, 18, p[1]) * auf(KM[1] - 1, KM[1] - 3.5, p[1]) },
  mund: { yMin: W([0, 29.4, 0])[1] - 1, innen: (x, y, z) => { const l = L([x, y, z]), t = tvon(l[0]); return l[0] >= AB && l[1] < first(t) - .1 && l[1] > kinn(t) + .1 && Math.abs(l[2]) < halb(t); }, kehlAb: W([7, 32, 0])[0] },
  fl: { ACHSE0, AD, AN, HM, HH, HB, FEDERN, SCHULTER, BUERZEL, buerzelAr: 10, p: { schulter: S.flschulter || [3.4, 2.4, 4.6 * BR], hand: HANDG, knick: [HYY - 2.5, HYY + .8], hd: HYY + .3, wink: [HYY * .62, HYY + 5], wende: [HYY * .5, HYY + 2.5], twist: HYY + 6, NY: Math.ceil(HYY + 10), faltX: [2.0, 2.2], ...S.flp } },
  sw: SCHWANZ, bein: BEIN, form: FORM, vh: VH, haken: {},
  schatten: { r: [32, 64], mitte: [[0, 15], [2, 17]] }, kopfExtra: { ...(S.taucht ? { taucht: 1 } : {}), ...(S.gruendelt ? { gruendelt: 1 } : {}) },
  ansichten: { ...FLUGBILDER, seite: [0, 3, SV, HS, {}], links: [180, 3, SV, HS, {}], schraeg: [38, 6, SV, HS, { kd: -.2 }], vorn: [90, 4, [0, SV[1], 0], HS, {}], hinten: [-90, 10, [0, SV[1], 0], HS, {}], schulter: [-38, 12, SV, HS, { kd: .9 }], brust: [50, 3, [9, 17, 0], 11, {}], beine: [35, 5, [0, 5, 0], 8, {}], ruecken: [-20, 50, SV, HS, {}],
    nass: [0, 4, NV, HS, NASS({})], nassl: [180, 4, NV, HS, NASS({})], nass3: [40, 8, NV, HS, NASS({ kd: -.2 })], nassv: [90, 6, [0, NV[1], 0], HS, NASS({})], nassh: [-60, 14, NV, HS, NASS({ kd: .5 })], nasso: [20, 60, NV, HS, NASS({})],
    kopf: [0, 2, [KV[0], KV[1], 0], 7.5 * KK, {}], kopf3: [40, 3, [KV[0], KV[1], 0], 7.5 * KK, {}], kopfv: [82, 2, [KV[0], KV[1], 0], 7.5 * KK, {}], kopfo: [30, 45, [KV[0], KV[1], 0], 8 * KK, {}], kinn: [75, -40, [KV[0], KV[1], 0], 7.5 * KK, {}], offen: [40, 3, [KV[0], KV[1], 0], 7.5 * KK, { schnabel: .3, kehle: .2 }],
    fkopfs: [0, 0, [KFX - 2, KFY, 0], 11, PF], fkopfo: [70, 40, [KFX - 2, KFY, 0], 11, PF], fkopfu: [80, -25, [KFX - 2, KFY, 0], 11, PF], brustputz: [40, 4, [A5[0] + 3, A5[1] + 3, 0], 13, BPH], brustputzv: [75, 12, [A5[0] + 3, A5[1] + 3, 0], 13, BPH], ...S.ansichten }
};
};

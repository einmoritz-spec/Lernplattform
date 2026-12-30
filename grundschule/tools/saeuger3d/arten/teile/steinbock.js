/* Alpensteinbock, gemeinsamer Bau: steinbock({ wer: "m" | "w" | "k", winter, name }). Bock 27 Einheiten Widerrist = 90 cm, Geiß 75 cm, Kitz 45 cm.
   Kopf in eigenen Maßen: k(t, q, z) mit t längs der Kopfachse vom Hinterkopf zur Nase, q quer dazu nach oben. */
"use strict";
const { bau, auf, M } = require("../../koerper.js"); require("../../../../js/saeuger3d-knochen.js"); const S3 = globalThis.Saeuger3D;
const mi = (a, b, t) => a + (b - a) * t, { hypot, cos, sin, max, min, PI, abs, floor } = Math;
/* ---------- Farben je Kleid: [Haargrund, Haarspitze] ---------- */
const KLEID = {
  "m0": { rumpf: [[98, 83, 69], [126, 109, 92]], ruecken: [[82, 67, 54], [108, 91, 75]], flanke: [[108, 94, 80], [140, 124, 106]], hals: [[92, 77, 64], [120, 103, 87]], bein: [[44, 34, 29], [60, 47, 40]], band: [[58, 45, 37], [76, 61, 51]], bauch: [[176, 164, 146], [214, 204, 188]], kopf: [[92, 77, 64], [118, 101, 85]], stirn: [[72, 54, 42], [94, 73, 57]], aal: [[52, 39, 31], [70, 54, 44]] },
  "m1": { rumpf: [[47, 37, 31], [70, 57, 48]], ruecken: [[40, 31, 26], [60, 48, 40]], flanke: [[60, 49, 41], [88, 74, 63]], hals: [[44, 34, 28], [66, 53, 44]], bein: [[29, 22, 19], [42, 33, 28]], band: [[34, 26, 22], [48, 38, 32]], bauch: [[150, 138, 122], [190, 179, 163]], kopf: [[58, 46, 38], [80, 66, 56]], stirn: [[44, 32, 26], [62, 47, 38]], aal: [[28, 21, 18], [42, 32, 27]] },
  "w0": { rumpf: [[116, 89, 66], [148, 119, 92]], ruecken: [[100, 74, 54], [131, 101, 76]], flanke: [[128, 103, 80], [161, 135, 108]], hals: [[122, 92, 67], [156, 124, 95]], bein: [[78, 53, 38], [100, 70, 51]], band: [[92, 63, 44], [118, 84, 60]], bauch: [[202, 188, 166], [238, 228, 210]], kopf: [[116, 90, 68], [148, 120, 95]], stirn: [[104, 70, 46], [134, 95, 65]], aal: [[74, 48, 34], [98, 67, 48]] },
  "w1": { rumpf: [[96, 72, 56], [128, 101, 81]], ruecken: [[84, 59, 44], [114, 85, 65]], flanke: [[108, 85, 68], [142, 117, 96]], hals: [[102, 80, 64], [134, 110, 91]], bein: [[52, 37, 29], [70, 52, 41]], band: [[64, 45, 35], [86, 63, 49]], bauch: [[186, 172, 152], [226, 215, 197]], kopf: [[98, 77, 62], [128, 105, 88]], stirn: [[86, 57, 41], [112, 79, 58]], aal: [[56, 38, 29], [76, 54, 42]] },
};
KLEID.k0 = { ...KLEID.w0, rumpf: [[126, 98, 72], [162, 132, 102]], ruecken: [[108, 80, 57], [142, 110, 82]], bein: [[92, 66, 48], [118, 88, 66]] }; KLEID.k1 = { ...KLEID.w1, rumpf: [[110, 86, 66], [146, 120, 96]], ruecken: [[94, 70, 53], [128, 100, 78]], flanke: [[122, 99, 79], [158, 133, 109]] };
/* Geiß und Kitz auf Fotos eher graubraun als orange: Farben ein Stück zum Grau hin */
for (const [n, t] of [["w0", .34], ["k0", .36], ["w1", .16], ["k1", .22]]) for (const f in KLEID[n]) KLEID[n][f] = KLEID[n][f].map(c => { const g = c[0] * .36 + c[1] * .5 + c[2] * .14; return c.map(v => mi(v, g, t) * (f === "bauch" ? 1 : .9)); });
/* ---------- Körperformen ---------- */
const FORM = {
  m: { massstab: 3.35, laenge_cm: 150, kopf: [12.6, 32.4], w: 41, gross: 1.13,
    rumpf: [[-17.6, 22.6, 17.2, 2.1], [-16.1, 25.2, 15.0, 3.5], [-12.8, 27.0, 13.6, 4.4], [-7.8, 27.0, 12.2, 5.0], [-1.4, 26.4, 11.5, 5.2], [3.0, 27.1, 11.3, 4.9], [6.6, 26.2, 12.4, 4.1], [8.8, 23.2, 15.2, 2.7]],
    hals: [[3.4, 21.0, 5.8, 4.2], [7.4, 24.2, 5.1, 3.6], [10.4, 27.8, 4.1, 3.0], [12.4, 31.2, 3.0, 2.45]], halsgelenk: [5.0, 21.8],
    vorn: [[5.2, 18.6, 2.5], [3.3, 13.8, 2.9], [4.4, 7.3, 2.65], [4.7, 1.4, 2.65]], vr: [3.6, 2.15, .98, .74], hinten: [[-13.8, 20.0, 2.1], [-11.0, 14.6, 3.1], [-17.0, 8.5, 2.7], [-15.6, 1.4, 2.7]], hr: [4.6, 2.7, .98, .74], huf: [2.0, .74] },
  w: { massstab: 2.8, laenge_cm: 118, kopf: [12.7, 32.3], w: 38, gross: .98,
    rumpf: [[-17.5, 22.6, 17.4, 2.0], [-16.0, 24.9, 15.5, 3.2], [-12.8, 26.7, 14.4, 4.0], [-7.8, 27.0, 13.1, 4.5], [-1.4, 26.7, 12.6, 4.6], [3.0, 27.2, 12.6, 4.1], [6.0, 25.6, 13.9, 3.4], [7.8, 23.2, 16.6, 2.2]],
    hals: [[3.2, 21.2, 4.7, 3.3], [6.8, 24.4, 3.8, 2.8], [9.8, 28.0, 2.95, 2.3], [12.0, 31.2, 2.35, 1.95]], halsgelenk: [4.6, 21.6],
    vorn: [[4.6, 19.2, 2.2], [2.7, 14.6, 2.6], [3.8, 7.8, 2.35], [4.1, 1.4, 2.35]], vr: [3.3, 1.9, .86, .66], hinten: [[-13.8, 20.4, 1.9], [-11.2, 15.0, 2.8], [-17.1, 8.9, 2.45], [-15.6, 1.4, 2.45]], hr: [4.4, 2.45, .88, .66], huf: [1.85, .66] },
  k: { massstab: 1.75, laenge_cm: 68, kopf: [12.0, 32.8], w: 33, gross: 1.12,
    rumpf: [[-16.6, 23.0, 18.0, 1.9], [-15.4, 25.2, 16.2, 3.0], [-12.6, 26.4, 15.4, 3.7], [-7.8, 26.4, 14.6, 4.0], [-1.4, 26.0, 14.2, 4.1], [3.0, 26.4, 14.2, 3.7], [5.8, 25.2, 15.4, 3.0], [7.4, 23.0, 17.6, 2.0]],
    hals: [[3.2, 21.6, 4.1, 2.9], [6.6, 24.8, 3.3, 2.45], [9.4, 28.4, 2.6, 2.1], [11.4, 31.4, 2.3, 1.95]], halsgelenk: [4.4, 22.0],
    vorn: [[4.4, 19.6, 2.0], [2.6, 15.6, 2.4], [3.7, 8.6, 2.15], [4.0, 1.4, 2.15]], vr: [2.9, 1.7, .96, .74], hinten: [[-13.6, 20.8, 1.8], [-11.0, 15.8, 2.6], [-16.4, 9.4, 2.25], [-15.0, 1.4, 2.25]], hr: [4.0, 2.2, .98, .74], huf: [1.9, .72] },
};
/* Kopf: Querschnitte [t, q, halbe Höhe, halbe Breite] */
const KOPF = {
  m: { s: [[0, 0, 2.35, 2.2], [2.1, .12, 2.55, 2.4], [4.2, .10, 2.15, 1.85], [6.2, .02, 1.80, 1.50], [7.5, -.05, 1.55, 1.38]], nase: [8.35, .30], auge: [3.05, .98, 1.98], r: .84, ohr: [.35, 1.5, 3.1], hoch: 2.35, mund: 5.9, mq: -1.10, kinn: 7.5, backe: [[2.2, -1.1, .8], [2.1, 1.6, 1.15]] },
  w: { s: [[0, 0, 2.1, 1.95], [2.0, .05, 2.3, 2.1], [4.1, 0, 1.85, 1.55], [6.0, -.06, 1.42, 1.18], [7.2, -.08, 1.2, 1.05]], nase: [7.9, .2], auge: [2.95, .82, 1.72], r: .84, ohr: [.2, 1.6, 2.7], hoch: 2.7, mund: 5.8, mq: -.84, kinn: 7.15, backe: [[2.1, -1.0, .7], [1.9, 1.45, 1.0]] },
  k: { s: [[0, 0, 2.2, 2.0], [1.9, .15, 2.35, 2.15], [3.7, -.05, 1.8, 1.55], [5.1, -.12, 1.35, 1.15], [6.1, -.12, 1.12, .98]], nase: [6.75, .12], auge: [2.75, .75, 1.80], r: .94, ohr: [.1, 1.6, 2.7], hoch: 2.7, mund: 5.0, mq: -.80, kinn: 6.1, backe: [[1.9, -1.0, .7], [1.8, 1.4, 1.0]] },
};
/* ---------- Hörner ---------- */
/* Glatte Kurve durch Punkte [x, y, z, Radius], n Schritte je Stück */
const kurve = (P, n) => { const g = i => P[min(P.length - 1, max(0, i))], L = []; for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < n + (i === P.length - 2); k++) { const t = k / n, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; L.push([0, 1, 2, 3].map(m => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t))); } return L; };
/* In gleichen Abständen neu abgetastet, damit die Schmuckwülste gleichmäßig sitzen */
const gleich = (L, h) => { const A = [L[0]]; let rest = h; for (let i = 1; i < L.length; i++) { let a = L[i - 1], d = hypot(L[i][0] - a[0], L[i][1] - a[1], L[i][2] - a[2]); while (d >= rest) { const t = rest / d; a = a.map((x, m) => mi(x, L[i][m], t)); A.push(a); d -= rest; rest = h; } rest -= d; } A.push(L[L.length - 1]); return A; };
function hoerner(wer, k) {
  const [bx, by] = k(1.35, wer === "m" ? 2.0 : 1.7), P = wer === "m"
    ? [[-.5, -2.3, .72, 1.40], [-.15, -.9, .85, 1.42], [.1, 1.4, 1.0, 1.34], [.05, 4.8, 1.55, 1.24], [-1.1, 8.7, 2.45, 1.10], [-3.5, 12.2, 3.4, .94], [-6.8, 14.7, 4.2, .75], [-10.4, 15.7, 4.8, .55], [-13.6, 15.5, 5.0, .33], [-15.3, 14.9, 5.0, .10]]
    : wer === "w" ? [[-.1, -.7, .72, .74], [.3, 1.2, .85, .70], [.45, 3.6, 1.15, .60], [-.2, 6.2, 1.6, .48], [-1.7, 8.4, 2.05, .34], [-3.6, 9.7, 2.4, .10]] : [[0, -.5, .8, .42], [.1, .5, .9, .36], [.05, 1.5, 1.0, .22], [-.1, 2.1, 1.05, .06]];
  const L = gleich(kurve(P.map(([x, y, z, r]) => [bx + x, by + y, z, r]), 10), wer === "m" ? .40 : .30), n = L.length, haupt = { p: L.map(x => x.slice(0, 3)), r: L.map((x, i) => max(.03, x[3] * (wer === "k" ? 1 : 1 + (i % 4 === 0 ? .05 : -.02)))) };
  if (wer === "k") return [{ ...haupt, farbe: [62, 52, 45], spitze: [84, 74, 64] }];
  const farbe = wer === "m" ? [94, 82, 69] : [98, 82, 67], spitze = wer === "m" ? [66, 56, 47] : [58, 48, 41]; if (wer === "w") { haupt.r = L.map((x, i) => max(.03, x[3] * (i < n * .7 && i % 4 === 0 ? 1.13 : 1))); return [{ ...haupt, farbe, spitze }]; }
  /* Vorderkante des Bocks: kräftige Schmuckwülste, etwa 15 bis zur Spitze hin schwächer. Zweiter Strang vor dem Hauptstrang, so ist das Horn vorn breit und kantig */
  const v = L.map((x, i) => { const a = L[max(0, i - 1)], b = L[min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = hypot(dx, dy); return [dy / l, -dx / l]; }), w = i => i % 4 === 0 ? 1 : i % 4 === 1 || i % 4 === 3 ? .35 : 0, bis = floor(n * .86);
  return [{ ...haupt, farbe, spitze }, { p: L.slice(0, bis).map((x, i) => { const u = x[3] * (.52 + .17 * w(i) * auf(n, n * .55, i)); return [x[0] + v[i][0] * u, x[1] + v[i][1] * u, x[2]]; }), r: L.slice(0, bis).map((x, i) => x[3] * (.72 + .17 * w(i) * auf(n, n * .55, i))), farbe: [108, 95, 80], spitze: [82, 70, 58] }];
}
/* Kinnbart: kurze Strähnen am Unterkiefer */
const bart = (k, H, C) => Array.from({ length: 22 }, (_, i) => { const u = (i * .618) % 1, z = ((i * .37) % 1 - .5) * .9, L = 1.5 + 1.1 * ((i * .73) % 1), t = H.kinn - 1.9 + 1.3 * u, z2 = z * .7, a = k(t, -1.7, z), b = k(t - .15, -2.1 - L * .35, z2), c = k(t - .7, -2.0 - L * 1.05, z2 * .6); return { einzeln: 1, k: "kiefer", glatt: 1, p: [a, b, k(t - .40, -2.1 - L * .72, z2 * .8), c], r: [.20, .19, .13, .02], farbe: C.aal[0], spitze: C.hals[1] }; });
function steinbock({ wer, winter: W, name }) {
  const F = FORM[wer], H = KOPF[wer], C = KLEID[wer + (W ? 1 : 0)], bock = wer === "m", kitz = wer === "k", w = F.w * PI / 180, D = [cos(w), -sin(w)], Q = [sin(w), cos(w)], k = (t, q, ...r) => [F.kopf[0] + D[0] * t + Q[0] * q, F.kopf[1] + D[1] * t + Q[1] * q, ...r], NA = k(...H.nase), mund = k(H.mund, H.mq), kinn = k(H.kinn, H.mq - .04), st = (kinn[1] - mund[1]) / (kinn[0] - mund[0]), ax = k(H.auge[0], H.auge[1]), hl = F.rumpf[0];
  const [, , VK, VB] = F.vorn, [, , HK, HB] = F.hinten, vc = F.vr[2], hc = F.hr[2], HS = F.hinten;
  const B = bau({
    name, latein: "Capra ibex", laenge_cm: F.laenge_cm, massstab: F.massstab, bauart: "huf",
    rumpf: F.rumpf, hals: F.hals, halsweich: 2.8, halsgelenk: F.halsgelenk, kopfgelenk: k(0, -.3), kopfgross: F.gross, kopfachse: [1, -.12, 0],
    kopf: H.s.map(([t, q, a, b]) => k(t, q, a, b)), backen: [k(...H.backe[0]), H.backe[1], -F.w], nase: [NA, bock ? [.54, .60, .94] : [.42, .47, .68], -F.w + 6], nasenfarbe: [58, 49, 45],
    maul: { x: mund[0], y: x => mund[1] + st * .95 * (x - mund[0]), kinn: kinn[0], dick: bock ? .62 : .50, linie: C.stirn[0], zunge: [k(H.mund + .5, H.mq - .25, 0), [.7, .12, .3]] },
    ohr: { ort: k(...H.ohr), hoch: H.hoch, breit: 1.05, dick: .22, neig: 26, aus: bock ? 52 : 40, dreh: 48, spitz: .7, fein: .4 },
    /* Ziegenauge: helle, gelbbraune Iris, Pupille nicht zu klein, damit der Blick ruhig bleibt */
    auge: { ort: [...ax, H.auge[2]], r: H.r, tief: .74, lid: .08, schraeg: .13, weite: 1.05, braue: .45, lidrand: .06, iris: kitz ? [96, 62, 34] : [156, 108, 52], pupille: kitz ? .56 : .44, ring: [18, 13, 11], um: C.stirn[0], ho: C.stirn[0], hu: M(C.kopf[0], C.stirn[0], .5), richt: [.44, .06, .89] },
    vorn: { g: F.vorn, r: F.vr, flach: .64, weich: 1.7, fuss: "huf", lang: F.huf[0], breit: F.huf[1], hufhoch: 1.15, afterweit: vc + .05 }, hinten: { g: F.hinten, r: F.hr, flach: .62, weich: 1.8, fuss: "huf", lang: F.huf[0], breit: F.huf[1], hufhoch: 1.15, afterweit: vc + .05 },
    teile: [
      { k: "hinten0", z: [[-15.4, HS[0][1] - .5, 1.8], [-13.8, HS[1][1] - .3, 2.7], F.hr[0] * .66, F.hr[1] * .76, .72], w: 2.4, s: 1 }, { k: "hinten1", z: [[-12.8, HS[1][1] - .2, 2.8], [HK[0] + .8, HK[1] + 1.3, HK[2]], F.hr[1] * .9, hc * 1.35, .74], w: 1.8, s: 1 },
      { k: "hinten2", e: [[HK[0] - .4, HK[1] + .1, HK[2]], [hc * .85, 1.3, hc * .8], 18], w: .8, s: 1 }, { k: "vorn2", e: [[VK[0] + .15, VK[1], VK[2]], [vc * .98, 1.35, vc * .96], 0], w: .9, s: 1 },
      { k: "vorn2", e: [[VB[0] - .25, 2.5, VB[2]], [vc * .92, .85, vc * .88], 0], w: .6, s: 1 }, { k: "hinten2", e: [[HB[0] - .3, 2.5, HB[2]], [hc * .92, .85, hc * .88], 0], w: .6, s: 1 },
      { k: "brust", e: [[4.4, F.vorn[0][1] + .6, F.vorn[0][2] + .3], [2.8, 4.8, bock ? 2.2 : 1.7], -12], w: 2.4, s: 1 },
      /* Ganasche und Stirnwulst, aus dem die Hörner steigen */
      { k: "kopf", e: [k(H.backe[0][0] + .3, H.backe[0][1] - .5, 0), [2.4, 1.3, 1.2], -F.w], w: 1.2 }, { k: "kopf", e: [k(1.55, bock ? 1.75 : 1.5, .7), bock ? [1.9, 1.15, 1.25] : [1.3, .85, .9], -F.w], w: 1.1, s: 1 },
    ],
    mittelfuss: [.25, .5], schwanz: { g: [[0, 0], [1.1, .1], [1.9, .6], [2.5, 1.3], [2.9, 2.1], [3.1, 2.9]].map(([a, b]) => [hl[0] + .9 - a, hl[1] + .4 - b, 0]), r: [.60, .55, .52, .46, .36, .2] },
    horn: [...hoerner(wer, k), ...(bock ? bart(k, H, C) : [])], hufe: [36, 31, 28], fein: { pfote: 12, netz: process.env.GROB ? [1, .7, .4] : [.52, .34, .20] }, beinstrich: [17, 12.5], haarab: W ? 1.5 : 2.0, kopfmitte: [k(3.5, 0)[0] - (bock ? 1.5 : 0), k(3.5, 0)[1] + (bock ? 4 : 1.5), 0], mitte: [-1, bock ? 24 : 20, 0], radius: bock ? 54 : 44,
    fell(p, n, g, z) {
      const [x, y] = p, s = abs(p[2]), r = z.rauschen, f = r(.9) - .5, f2 = r(.35) - .5; let a = C.rumpf[0], b = C.rumpf[1], l = W ? 2.4 : kitz ? 2.1 : 2.1, d = .52, steif = W ? .0 : -.05; const m2 = (F, t) => { a = M(a, F[0], t); b = M(b, F[1], t); };
      const by = F.rumpf.reduce((q, R, i) => i && x > F.rumpf[i - 1][0] && x <= R[0] ? mi(F.rumpf[i - 1][2], R[2], (x - F.rumpf[i - 1][0]) / (R[0] - F.rumpf[i - 1][0])) : q, F.rumpf[4][2]), rumpf = (1 - g.kopf) * (1 - g.hals) * (1 - g.bein) * (1 - g.schwanz);
      m2(C.ruecken, auf(.1, .9, n[1] + f2 * .3) * .8); m2(C.flanke, auf(by + 9.5, by + 4.5, y + f2 * 2) * .75);
      if (g.hals > 0) { m2(C.hals, g.hals * .75); l += g.hals * (bock && W ? .6 : .2); m2(C.band, g.hals * auf(20, 15.5, y + f) * .6); }
      /* dunkles Flankenband über dem hellen Bauch */
      m2(C.band, rumpf * auf(by + 4.0, by + 2.2, y + f * .8) * auf(by - .4, by + .8, y) * (kitz ? .4 : .75)); const u = rumpf * auf(-.55, -.86, n[1] + f * .15) * auf(6, 3, x); m2(C.bauch, u);
      const aal = auf(1.1, .3, s + f * .3) * auf(.3, .75, n[1]) * (1 - g.kopf) * (1 - g.bein) * (1 - g.schwanz); m2(C.aal, aal * (kitz ? .8 : .7)); l += aal * auf(-2, 8, x) * (bock ? 1.1 : .5); steif += aal * auf(-2, 8, x) * .2;
      if (g.bein > 0) { const t = x < -5 ? auf(16, 10.5, y + f * 1.5) : auf(17.5, 12, y + f * 1.5), q = g.bein; m2(C.bein, t * q); /* Innenseite und Rückseite der Hinterläufe hell */ const inn = q * auf(.0, -.75, p[2] < 0 ? -n[2] : n[2]) * auf(8, 13, y); m2(C.bauch, inn * .6); const rs = q * auf(-.5, -.92, n[0]) * auf(3, 6, y) * auf(15, 11, y); m2(C.bauch, rs * .45); l = mi(l, mi(2.1, .7, auf(17.5, 12.5, y)), q); d = mi(d, .44, t * q); steif = mi(steif, -.06, q); }
      /* Spiegel: schmales Weiß rund um den Schwanz und an der Hinterkante der Keulen */
      const sp = auf(-15.6, -16.7, x + f * .4) * auf(1.15, .8, hypot(s / 2.5, (y - hl[1] + 2.2) / 4.2) + f * .15) * (1 - g.schwanz); a = M(a, [198, 186, 168], sp); b = M(b, [240, 232, 218], sp); l = mi(l, 1.3, sp);
      const sw = auf(.08, .45, g.schwanz) * auf(1.0, .6, s); if (sw > 0) { const o = auf(.0, .4, n[1] - n[0] * .3), T = auf(.45, .8, z.laengs); a = M(a, M(C.bauch[0], M(C.ruecken[0], C.aal[0], T), max(o, T)), sw); b = M(b, M(C.bauch[1], M(C.ruecken[1], C.aal[1], T), max(o, T)), sw); l = mi(l, 1.4 + T * .8, sw); d = mi(d, .4, sw); steif = mi(steif, -.1, sw); }
      if (!W && l > 1.9) { const q = M(a, b, .45), t = .55 * (1 - g.kopf) * (1 - sp); a = M(a, q, t); b = M(b, q, t); d = .42; }
      l = mi(l, .9, max(auf(-.35, -.75, n[1]) * auf(by + 2.5, by + .8, y), auf(-8, -10, x) * auf(18.5, 17, y) * auf(2.4, 1.8, s)) * (1 - g.kopf) * (1 - g.hals));
      const fleck = (cx, cy, rx, ry, w) => { const c = cos(w), q = sin(w), X = x - cx, Y = y - cy; return auf(1, .1, hypot((X * c + Y * q) / rx, (Y * c - X * q) / ry)) * auf(.5, 1.6, s); };
      const ton = 1 + (r(1.7) - .5) * .16 + (r(3.1) - .5) * .10 + (1 - g.kopf) * (W ? .7 : 1) * (.18 * fleck(4.0, 19.8, 2.6, 5, .25) - .17 * fleck(0, 18.4, 1.8, 6, .2) + .10 * fleck(-5, 21, 4.4, 3.2, 0) - .13 * fleck(-9.4, 17.2, 2.1, 4.4, -.35) + .17 * fleck(-13.6, 19.4, 3, 4.4, -.3));
      if (g.kopf > 0) {
        const X = x - F.kopf[0], Y = y - F.kopf[1], t = X * D[0] + Y * D[1], q = X * Q[0] + Y * Q[1], T = H.nase[0]; let c = C.kopf[0], h = C.kopf[1];
        const stirn = auf(.3, .75, n[0] * Q[0] + n[1] * Q[1] + f * .3) * auf(T * .85, T * .45, t); c = M(c, C.stirn[0], stirn * .85); h = M(h, C.stirn[1], stirn * .85);
        /* helle Ringe ums Auge, dunkler Schatten davor, helle Lippen */
        const e = hypot((t - H.auge[0]) / 1.55, (q - H.auge[1]) / 1.15), hr = auf(1.15, .8, e) * auf(.6, 1.1, s); c = M(c, C.flanke[1], hr * .4); h = M(h, C.bauch[0], hr * .35);
        const wange = auf(-.4, -1.5, q) * auf(T * .75, T * .4, t); c = M(c, C.flanke[0], wange * .6); h = M(h, C.flanke[1], wange * .7);
        const mz = auf(2.0, .9, hypot(x - NA[0], y - NA[1], s * .8)); c = M(c, C.bauch[0], mz * .5); h = M(h, C.bauch[1], mz * .5); const lp = auf(T * .60, T * .72, t) * auf(H.mq + .45, H.mq + .05, q); c = M(c, C.bauch[0], lp * .7); h = M(h, C.bauch[1], lp * .7);
        const kb = bock ? auf(-1.9, -2.5, q) * auf(H.kinn - 2.6, H.kinn - 1.6, t) : 0; c = M(c, C.aal[0], kb); h = M(h, C.aal[1], kb);
        a = M(a, c, g.kopf); b = M(b, h, g.kopf); l = mi(l, .55 + (W ? 1.3 : .9) * auf(T * .35, 0, t) + kb * .5, g.kopf); d = mi(d, .36, g.kopf); steif = mi(steif, -.15, g.kopf);
      }
      return { a: a.map(v => v * ton), b: b.map(v => v * ton), l, d, dunkel: 0, steif };
    },
    ohrfell: (rand, innen, y) => innen ? M(M(C.kopf[1], C.bauch[0], .4), C.bauch[1], auf(.25, .8, rand)) : M(C.hals[1], C.stirn[0], auf(.4, .95, y) * .7),
    wesen: { bauch: bock ? 9.6 : 8.6, gewichte: bock ? { sichern: 3, wiederkaeuen: 1.1 } : kitz ? { traben: 1.6, aesen: 2.6 } : {} },
  });
  /* Äsen: Halswinkel so suchen, dass die Nase den Boden erreicht */
  const f = { y: -.6, nick: -.04, lende: -.04, brust: -.20, kn: bock ? -.85 : -.95, vorn: 1.0 }, G = S3.geruest(B.gelenke), nase = hals => { const h = S3.haltung(); h.y = f.y; h.nick = f.nick; h.brust[0] = f.brust; h.hals[0] = hals; h.kn = f.kn; h.pfoten.forEach((q, i) => { [q.x, , q.z] = G.stand(i); }); return G.punkt(G.rechne(h), "kopf", [...NA, 0])[1]; };
  let u = -2.2, o = 0; for (let i = 0; i < 26; i++) { const q = (u + o) / 2; if (nase(q) < 1.1) u = q; else o = q; } B.wesen.formen = { tief: { ...f, hals: o } }; if (process.env.GROB) console.log("Hals", o, nase(o)); return B;
}
module.exports = { steinbock };

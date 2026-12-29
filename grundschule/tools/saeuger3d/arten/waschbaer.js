/* Waschbär. Maße in cm, Blick +x, oben +y, rechte Seite +z, Boden y = 0. Steht auf allen vieren, daraus wird jede Haltung gebogen.
   Körperteile: k = Knochen, e = Ellipsoid [Mitte, Halbachsen, Neigung in Grad], z = Zapfen [von, bis, Radius von, Radius bis, flach], w = Weichheit, s = beide Seiten */
"use strict";
const auf = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const S = [10.5, 19.5, 4.2], EB = [7.0, 11.4, 5.0], HG = [9.4, 3.5, 4.8], HB = [11.7, 1.25, 4.9];
const HU = [-14.5, 18.5, 4.2], KN = [-8.6, 11.6, 5.9], FG = [-16.0, 3.7, 5.2], FB = [-10.4, 1.25, 5.5];
const SW = [[-21, 21.6, 0], [-26, 18.8, 0], [-30.6, 15.7, 0], [-35.2, 13, 0], [-40, 11.2, 0], [-45.5, 10.4, 0]], SR = [3.0, 2.9, 2.95, 2.8, 2.4, 1.3];
/* Fünf lange Finger, der mittlere am weitesten vorn */
const finger = (B, k, l) => [-1.55, -.85, 0, .85, 1.5].map((z, i) => { const L = l * [.80, .97, 1.05, .98, .78][i], a = [B[0] - Math.abs(z) * .28, B[1] - .35, B[2] + z * .74], b = [B[0] + L * (1 - Math.abs(z) * .06), .50, B[2] + z * 1.62]; return { k, z: [a, b, .54, .37], w: .22, s: 1, zehe: 1 }; });
module.exports = {
  name: "Waschbär", latein: "Procyon lotor", laenge_cm: 55,
  gelenke: { becken: [-14, 20.5, 0], lende: [-6, 22.5, 0], brust: [4, 21.5, 0], hals: [12.5, 21.5, 0], kopf: [19.6, 23.8, 0], kiefer: [25.2, 21.9, 0], ohr: [22.3, 28.6, 4.1], schwanz: SW, vorn: [S, EB, HG, HB], hinten: [HU, KN, FG, FB] },
  kopfgross: 1.12, kralle: .85,
  teile: [
    { k: "becken", e: [[-14.8, 20.9, 0], [7.8, 8.0, 7.3], 14], w: 4 }, { k: "lende", e: [[-6.2, 21.9, 0], [10, 8.5, 7.8], 0], w: 4 }, { k: "lende", e: [[-4.5, 15.2, 0], [11.8, 6.0, 7.2], 2], w: 4 },
    { k: "brust", e: [[5, 19.9, 0], [9.4, 8.3, 7.2], -9], w: 4 }, { k: "brust", e: [[10.8, 19.6, 0], [5.2, 6.4, 5.5], 0], w: 3.5 }, { k: "hals", z: [[11, 20.4, 0], [19.8, 23.3, 0], 7.3, 5.9], w: 3 },
    /* Kopf: breiter Schädel, runde Backen, schlanke Schnauze */
    { k: "kopf", e: [[21.6, 25.0, 0], [5.3, 4.6, 5.3], -6], w: 1.6 }, { k: "kopf", e: [[21.9, 23.2, 3.5], [3.9, 3.6, 3.6], -10], w: 1.6, s: 1 }, { k: "kopf", e: [[25.4, 25.1, 0], [3.3, 2.75, 3.45], -18], w: 1.5 },
    { k: "kopf", z: [[26.0, 23.5, 0], [31.0, 22.65, 0], 2.7, 1.42], w: 1.5 }, { k: "kopf", e: [[29.8, 21.95, .78], [1.85, 1.0, 1.05], -4], w: .7, s: 1 }, { k: "kopf", e: [[32.35, 23.15, 0], [.88, .78, 1.02], -14], w: .28, nase: 1 },
    { k: "kiefer", z: [[24.4, 21.1, 0], [30.1, 20.95, 0], 2.1, .95], w: 1.1 },
    { k: "vorn0", z: [S, EB, 4.4, 2.7, .82], w: 2.6, s: 1 }, { k: "vorn1", z: [EB, HG, 2.8, 1.6], w: 1.6, s: 1 }, { k: "vorn2", z: [HG, HB, 1.35, 1.05], w: 1, s: 1 }, { k: "vorn2", e: [HB, [1.5, .85, 1.5], 0], w: .7, s: 1 }, ...finger(HB, "vorn3", 4.3),
    { k: "hinten0", z: [HU, KN, 6.3, 3.5, .74], w: 2.8, s: 1 }, { k: "hinten1", z: [KN, FG, 3.6, 1.7], w: 1.8, s: 1 }, { k: "hinten2", z: [FG, FB, 1.65, 1.1], w: 1, s: 1 }, { k: "hinten2", e: [[-16.1, 2.1, 5.2], [1.5, 1.5, 1.35], 0], w: 1.2, s: 1 }, { k: "hinten2", e: [FB, [1.9, .9, 1.55], 0], w: .7, s: 1 }, ...finger(FB, "hinten3", 3.7),
    ...SR.slice(0, 5).map((r, i) => ({ k: "schwanz" + i, z: [SW[i], SW[i + 1], r, SR[i + 1]], w: 1.6 })),
  ],
  ohr: { ort: [21.6, 29.0, 4.9], hoch: 2.75, breit: 2.2, dick: .48, spitz: .06, neig: -10, aus: 30, dreh: 34 },
  maul: { x: 27.0, y: x => 21.42 - .05 * (32 - x), zunge: [[28.6, 20.95, 0], [2.5, .34, .72]],
    zaehne: [[[30.80, 21.45, .72], [30.90, 20.55, .78], "kopf"], [[30.25, 21.1, .52], [30.35, 21.95, .58], "kiefer"], [[29.10, 21.4, .95], [29.10, 21.0, .98], "kopf", .2], [[28.10, 21.3, 1.15], [28.10, 20.9, 1.15], "kopf", .22], [[28.70, 21.1, .75], [28.70, 21.45, .78], "kiefer", .2]] }, nase: { ort: [32.35, 23.15, 0] },
  auge: { ort: [27.7, 25.35, 2.3], r: .98, tief: .66, iris: [54, 33, 19], ring: [58, 46, 38], um: [40, 31, 26], ho: [38, 29, 24], hu: [38, 29, 24], breit: 1.04 },
  loecher: [[[33.05, 23.25, .52], [.55, .2, .24]]],
  /* Schnurrhaare: Ansatz, Richtung, Länge */
  schnurr: Array.from({ length: 26 }, (_, i) => { const s = i % 2 ? -1 : 1, k = i >> 1, r = k % 4, c = k >> 2; return [[30.5 - c * .55, 22.15 - r * .28, (1.35 + c * .12) * s], [-.25 - c * .15 + (r - 1.5) * .06, .16 - r * .17 + (k % 3) * .04, s], 5.2 + c * 1.1 - r * .35]; }),
  krallen: [44, 36, 30],
  /* Fell je Ort: p Punkt, n Normale, g Gewicht je Knochengruppe. Gibt Grundfarbe, Spitzenfarbe, Länge, Abstand */
  fell(p, n, g, z) {
    const M = (a, b, t) => { t = Math.min(1, Math.max(0, t)); return a.map((x, i) => x + (b[i] - x) * t); }, [x, y] = p, s = Math.abs(p[2]), r = z.rauschen;
    /* Rumpf: graue, dunkel gespitzte Grannen über brauner Wolle, dunkler Aalstrich */
    const o = auf(-.5, .9, n[1]), strich = auf(4.2, .4, s) * auf(.3, .8, n[1]); let a = M([98, 91, 85], [62, 57, 53], o), b = M([160, 154, 145], [124, 119, 113], o); a = M(a, [40, 36, 33], strich * .7); b = M(b, [80, 74, 68], strich * .7);
    let l = 4.4, d = .92, dunkel = .75 + .25 * o, steif = .5; const u = auf(-.35, -.85, n[1]); a = M(a, [104, 94, 84], u * .7); b = M(b, [156, 144, 129], u * .7); l = l * (1 - .15 * u);
    if (g.hals > 0) { a = M(a, [88, 81, 75], g.hals); b = M(b, [152, 145, 135], g.hals); l = l + (4.2 - l) * g.hals; }
    if (g.bein > 0) { const t = auf(11.5, 3.6, y); a = M(a, M([80, 72, 66], [66, 58, 53], t), g.bein); b = M(b, M([140, 131, 121], [108, 99, 91], t), g.bein); l += ((x < 0 ? 3.9 : 3.6) + (1.25 - 3.6) * t - l) * g.bein; d += (1.0 - .42 * t - d) * g.bein; dunkel *= 1 - .5 * t * g.bein; }
    if (g.pfote > 0) { const zeh = auf(3.4, 1.9, y); a = M(a, M([84, 76, 69], [62, 54, 49], zeh), g.pfote); b = M(b, M([134, 125, 115], [104, 94, 86], zeh), g.pfote); l += (1.15 - .5 * zeh - l) * g.pfote; d += (.56 - d) * g.pfote; dunkel *= 1 - g.pfote; }
    if (g.schwanz > 0) { /* Ringe: am Ansatz grau, dann sechs dunkle, Spitze schwarz */ const t = z.laengs, q = (t * 5.6 + .22) % 1, ri = t > .87 ? 1 : t < .06 ? .2 : auf(.42, .50, q) * auf(1, .93, q); a = M(a, M([136, 125, 110], [24, 20, 18], ri), g.schwanz); b = M(b, M([184, 172, 153], [38, 32, 29], ri), g.schwanz); l += (2.5 - l) * g.schwanz; d += (.68 - d) * g.schwanz; dunkel *= 1 - .8 * g.schwanz; steif = .9; }
    if (g.kopf > 0) {
      /* Gesicht, gemessen vom Auge aus (28, 25.35, 2.25). ob = nach oben, se = zur Seite */
      const ob = y - 25.35, se = s - 2.25, f = (r(1.3) - .5) * .35, vorn = auf(20.5, 23, x);
      let c = [92, 85, 79], h = [144, 136, 127]; const stirn = auf(1.2, 3.2, ob); c = M(c, [66, 58, 52], stirn * .8); h = M(h, [124, 114, 104], stirn * .7);
      const backe = auf(.8, -1.2, ob) * auf(2.2, 3.6, s); c = M(c, [134, 124, 113], backe * .8); h = M(h, [190, 181, 168], backe * .8);
      /* heller Streif: über dem Auge, außen um die Maske herum bis zur Backe */
      const br = .95 + ob * 0, bogen = Math.hypot((se - .75) / 3.75, (ob + 1.1) / 2.80), weiss = Math.exp(-Math.pow((bogen - 1.0 + f * .1) / .22, 4)) * auf(-2.4, -1.0, ob + .25 * se) * auf(.75, 1.15, s) * vorn; c = M(c, [222, 215, 203], weiss * .95); h = M(h, [246, 241, 231], weiss * .95);
      /* Schnauze weiß, Nasenrücken dunkel bis in die Stirn */
      const sch = auf(28.2, 29.4, x + (y - 22.5) * -.25 + f), unten = auf(22.6, 21.6, y + (x - 28) * -.05) * auf(23.5, 26, x); const w2 = Math.max(sch, unten * .9); c = M(c, [218, 211, 200], w2); h = M(h, [240, 235, 226], w2);
      const ruecken = auf(1.05, .45, s + (x < 28 ? 0 : (x - 28) * .06)) * auf(23.2, 23.7, y + (x - 30) * .12) * auf(32, 30.2, x) * auf(21.5, 25, x); c = M(c, [58, 48, 42], ruecken * .92); h = M(h, [84, 72, 63], ruecken * .92);
      /* Maske: ums Auge, nach außen unten breit auslaufend */
      const mx = se * .90 - ob * .44, my = ob * .90 + se * .44, mitte = Math.hypot((mx - 1.55) / 3.05, (my + .40) / (1.36 + .10 * mx)), maske = auf(1.10, .90, mitte + f * .35) * vorn * auf(.75, 1.2, s) * auf(30.0, 29.1, x); c = M(c, [24, 19, 17], maske); h = M(h, [40, 32, 28], maske);
      /* dunkle Kehle hinter dem Kinn */ const ke = auf(20.9, 19.8, y) * auf(26.5, 24.5, x) * .5; c = M(c, [80, 68, 60], ke); h = M(h, [120, 106, 94], ke);
      a = M(a, c, g.kopf); b = M(b, h, g.kopf); const kn = Math.hypot(x - 32.3, y - 23.1, s), L = .42 + 2.9 * auf(4.5, 12.0, kn) + 1.6 * backe * auf(8, 12, kn); l += (L - l) * g.kopf; d += (.36 + .42 * auf(3, 12, kn) - d) * g.kopf; dunkel = dunkel * (1 - g.kopf) + g.kopf * .35 * stirn * (1 - weiss); steif += (.22 - steif) * g.kopf;
    }
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell(rand, innen) { const M = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t); return innen ? M([104, 88, 82], [214, 206, 192], auf(.70, .84, rand)) : M([50, 43, 39], [214, 206, 192], auf(.84, .97, rand)); },
};

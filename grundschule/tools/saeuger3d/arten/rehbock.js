/* Rehbock im Sommerfell, Vorlage für alle Huftiere. Einheit rund 2,9 cm: Widerrist 24 Einheiten = 70 cm */
"use strict";
const { bau, auf, M } = require("../koerper.js");
const mi = (a, b, t) => a + (b - a) * t;
/* Gehörn: dunkle Stange mit Perlen am Grund und drei hellen Enden (Vorder-, Hintersprosse, Spitze) */
const ST = [70, 52, 38], SP = [196, 176, 144];
const stange = (P, R, perlen) => { const p = [], r = []; for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < (i === P.length - 2 ? 4 : 3); k++) { const t = k / 3, u = i + t; p.push(P[i].map((x, m) => mi(x, P[i + 1][m], t))); r.push(Math.max(.03, mi(R[i], R[i + 1], t) + (k % 2 ? perlen : -perlen * .4) * (u < 3.4 ? 1 : 0))); } return { p, r, farbe: ST, spitze: SP }; };
module.exports = bau({
  name: "Rehbock", latein: "Capreolus capreolus", laenge_cm: 110, massstab: 2.9, bauart: "huf",
  rumpf: [[-18.9, 23.8, 18.6, 1.7], [-16.8, 25.3, 16.8, 3.0], [-13, 26.1, 17.2, 3.4], [-7.5, 25.6, 17.0, 3.45], [-1, 24.9, 15.2, 3.75], [4.2, 25.1, 14.0, 3.6], [8.2, 24.5, 15.0, 3.0], [10.2, 22.8, 17.0, 2.1]],
  hals: [[6.4, 20.8, 3.9, 2.6], [10.6, 24.2, 2.8, 2.1], [13.3, 28.8, 2.05, 1.7], [15.2, 33.4, 1.8, 1.6]], halsweich: 2.6, halsgelenk: [9.4, 23.4], kopfgelenk: [15.6, 34.4],
  kopf: [[16.0, 35.2, 1.8, 1.75], [18.0, 35.5, 2.05, 1.95], [20.0, 34.8, 1.85, 1.8], [22.0, 33.65, 1.38, 1.22], [23.5, 33.0, 1.06, .95]],
  backen: [[18.5, 34.1, .9], [1.8, 1.4, 1.0], -25], nase: [[24.2, 32.85], [.62, .60, .74], -25],
  kopfgross: .93, maul: { x: 22.3, y: x => 32.45 - .33 * (x - 22.6), kinn: 23.85, dick: .52, zunge: [[23.6, 32.0, 0], [1.0, .14, .34]] },
  ohr: { ort: [15.4, 39.1, 3.05], hoch: 3.3, breit: 1.5, dick: .26, neig: 14, aus: 38, dreh: 40, spitz: .45 },
  auge: { ort: [19.5, 35.35, 1.6], r: .76, tief: .62, iris: [66, 38, 21], pupille: .45, ring: [16, 11, 9], um: [58, 36, 24], richt: [.42, .06, .90] },
  vorn: { g: [[7.2, 19.2, 1.9], [4.6, 15.4, 2.3], [5.6, 8.5, 2.1], [6.1, 1.35, 2.1]], r: [3.0, 1.7, .70, .52], flach: .62, weich: 1.6, fuss: "huf", lang: 1.6, breit: .56, afterweit: .76 },
  hinten: { g: [[-14.4, 20.4, 1.7], [-11.6, 16.4, 2.5], [-16.8, 9.7, 2.2], [-15.2, 1.35, 2.2]], r: [4.4, 2.35, .78, .53], flach: .60, weich: 1.7, fuss: "huf", lang: 1.6, breit: .56, afterweit: .76 },
  teile: [
    /* Hinterkeule bis zum Sitzbein, Sprungbein, Fesselköpfe */
    { k: "hinten0", z: [[-16.4, 20.4, 1.6], [-13.6, 14.6, 2.35], 2.7, 1.5, .7], w: 2.4, s: 1 }, { k: "hinten2", e: [[-17.15, 9.75, 2.2], [.62, 1.15, .60], 14], w: .8, s: 1 }, { k: "vorn2", e: [[5.75, 8.5, 2.1], [.70, 1.3, .66], 0], w: .8, s: 1 },
    { k: "vorn2", e: [[5.7, 2.45, 2.1], [.68, .75, .64], 0], w: .5, s: 1 }, { k: "hinten2", e: [[-15.75, 2.45, 2.2], [.70, .75, .64], 0], w: .5, s: 1 },
    /* Ganasche: hier geht der Unterkiefer in die Kehle über */
    { k: "kopf", e: [[20.3, 33.2, 0], [2.3, 1.25, 1.15], -22], w: 1.2 },
  ],
  mittelfuss: [.25, .5],
  schwanz: { g: [[-18.6, 23.0, 0], [-19.1, 22.5, 0], [-19.5, 22.0, 0], [-19.8, 21.6, 0], [-20.0, 21.2, 0], [-20.1, 20.8, 0]], r: [.7, .6, .55, .5, .4, .3] },
  horn: [
    { p: [[16.75, 36.9, .9], [16.75, 37.15, .92], [16.75, 37.4, .95]], r: [.70, .84, .46], farbe: ST },
    stange([[16.8, 36.7, .85], [16.8, 37.9, 1.05], [16.9, 39.2, 1.3], [17.0, 40.4, 1.55], [16.7, 41.6, 1.75], [16.0, 43.2, 1.75]], [.52, .50, .43, .35, .25, .03], .08),
    stange([[16.95, 39.9, 1.45], [17.7, 40.6, 1.6], [18.3, 41.8, 1.65]], [.29, .21, .03], .02), stange([[16.8, 41.2, 1.7], [16.1, 41.6, 1.85], [15.1, 42.5, 1.95]], [.26, .18, .03], .02),
  ],
  hufe: [34, 29, 27], fein: { pfote: 13 }, beinstrich: [18, 14], haarab: .8, kopfmitte: [19.5, 36.5, 0], mitte: [0, 20, 0], radius: 50,
  fell(p, n, g, z) {
    const [x, y] = p, s = Math.abs(p[2]), r = z.rauschen, f = (r(.9) - .5) * .7, o = auf(-.5, .8, n[1]);
    /* Rumpf: rotbraun, oben satter, Bauch gelblich */
    let a = M([134, 76, 42], [112, 60, 33], o), b = M([158, 94, 54], [136, 76, 43], o), l = .7, d = .45, dunkel = .06 * o, steif = .04;
    const u = auf(-.55, -.95, n[1] + f * .1); a = M(a, [186, 146, 104], u * .8); b = M(b, [216, 180, 138], u * .8);
    /* Flanke nach unten heller, Hals etwas grauer: gibt dem Rumpf Form */
    const fl = auf(20, 15.5, y) * .35; a = M(a, [164, 112, 72], fl); b = M(b, [186, 130, 86], fl); if (g.hals > 0) { a = M(a, [126, 82, 54], g.hals * .5); b = M(b, [150, 100, 66], g.hals * .5); }
    /* Spiegel */
    const sp = auf(-17.4, -18.2, x + f * .3) * auf(1.12, .9, Math.hypot(s / 2.75, (y - 21.3) / 3.2) + f * .12);
    if (g.bein > 0) { const t = auf(15, 8, y), innen = auf(.1, -.7, n[2] * Math.sign(p[2])) * auf(9.5, 13, y); a = M(a, M(M([138, 80, 45], [128, 84, 54], t), [196, 156, 114], innen * .6), g.bein); b = M(b, M(M([162, 98, 58], [150, 104, 70], t), [222, 188, 148], innen * .6), g.bein); l += (mi(.7, .62, t) - l) * g.bein; d += (mi(.55, .42, t) - d) * g.bein; dunkel *= 1 - g.bein; }
    a = M(a, [226, 214, 194], sp); b = M(b, [250, 244, 230], sp); l += .75 * sp; if (g.hals > 0) { l += (.7 - l) * g.hals; d += (.38 - d) * g.hals; }
    if (g.schwanz > 0) { a = M(a, [226, 212, 190], g.schwanz * .9); b = M(b, [248, 240, 224], g.schwanz * .9); l += (1 - l) * g.schwanz; }
    if (g.kopf > 0) {
      const kn = Math.hypot(x - 24.2, y - 32.85, s); let c = [130, 78, 46], h = [156, 98, 60];
      const stirn = auf(35.6, 37.0, y) * auf(20.5, 18.5, x); c = M(c, [92, 60, 42], stirn * .7); h = M(h, [118, 80, 56], stirn * .7);
      const grau = auf(5.5, 3, kn); c = M(c, [122, 88, 64], grau * .7); h = M(h, [148, 112, 84], grau * .7);
      const kehl = auf(33.2, 32.4, y + (x - 20) * .35) * auf(15, 17, x); c = M(c, [200, 170, 136], kehl * .8); h = M(h, [232, 208, 178], kehl * .8);
      const band = auf(1.75, 1.45, kn); c = M(c, [38, 28, 24], band); h = M(h, [54, 40, 34], band);
      const fleck = auf(1.45, 1.75, kn) * auf(2.35, 1.9, kn) * auf(.5, .85, s) * auf(34.2, 33.3, y); c = M(c, [226, 214, 198], fleck * .6); h = M(h, [246, 238, 224], fleck * .6);
      const kinn = auf(32.45, 32.2, y + (x - 22.6) * .33) * auf(20.8, 22, x); c = M(c, [228, 218, 202], kinn); h = M(h, [250, 244, 232], kinn);
      a = M(a, c, g.kopf); b = M(b, h, g.kopf); l += (.45 + .6 * auf(2.5, 8, kn) - l) * g.kopf; d += (.34 + .14 * auf(3, 8, kn) - d) * g.kopf; dunkel *= 1 - g.kopf;
    }
    /* Sommerfell ist kurz und glatt: unter .8 setzt der Bäcker keine Büschel, die Haut zeichnet die feinen Härchen selbst */
    a = M(a, b, .6); return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen, y) => innen ? M([196, 166, 146], [240, 228, 208], auf(.25, .8, rand)) : M([126, 80, 50], [58, 42, 34], auf(.55, .95, y) * .7),
  wesen: {},
});

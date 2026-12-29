/* Gämse, gemeinsamer Bau für Sommer- und Winterkleid. Einheit rund 2,9 cm: Widerrist 27 Einheiten = 78 cm.
   gaemse({ winter: 0 | 1, name }) gibt das fertige Datenblatt zurück */
"use strict";
const { bau, auf, M } = require("../../koerper.js");
const mi = (a, b, t) => a + (b - a) * t;
/* Die Spitze darf nicht steiler als 64 Grad fallen, sonst dreht form.js den Querschnitt um und schnürt sie ein */
/* Glatte Kurve durch die Stützpunkte: die Krucke soll rund haken, nicht knicken */
const kurve = (P, R, n = 4) => { const g = (L, i) => L[Math.max(0, Math.min(L.length - 1, i))], cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t), p = [], r = []; for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < (i === P.length - 2 ? n + 1 : n); k++) { const t = k / n; p.push([0, 1, 2].map(m => cr(g(P, i - 1)[m], P[i][m], P[i + 1][m], g(P, i + 2)[m], t))); r.push(Math.max(.02, mi(R[i], R[i + 1], t))); } return { p, r }; };
/* Wülste im unteren Teil der Krucke */
const ringe = h => { h.r = h.r.map((r, i) => i < h.r.length * .45 && i % 2 ? r * 1.09 : r); return h; };
/* Farben je Kleid: [dunkel, hell] für Haargrund und Haarspitze */
const KLEID = [
  { rumpf: [[100, 72, 51], [114, 84, 60]], ruecken: [[75, 54, 39], [89, 64, 47]], flanke: [[121, 95, 71], [137, 109, 83]], hals: [[103, 77, 56], [121, 92, 68]], bein: [[54, 39, 30], [72, 53, 41]], aal: [[36, 26, 21], [50, 37, 29]], gesicht: [[190, 164, 130], [218, 194, 160]], zuegel: [[44, 32, 26], [58, 43, 34]], stirn: [[150, 116, 83], [178, 143, 106]], keule: [[164, 135, 104], [190, 161, 128]] },
  { rumpf: [[36, 27, 22], [58, 44, 35]], ruecken: [[23, 18, 16], [38, 29, 24]], flanke: [[44, 32, 25], [70, 52, 40]], hals: [[30, 23, 19], [48, 36, 29]], bein: [[25, 19, 16], [40, 30, 25]], aal: [[15, 12, 11], [26, 20, 17]], gesicht: [[206, 186, 156], [242, 228, 204]], zuegel: [[24, 18, 16], [36, 27, 23]], stirn: [[170, 138, 102], [212, 184, 146]], keule: [[104, 86, 68], [138, 116, 92]] },
];
function gaemse({ winter: W, name, fein = {} }) {
  const K = KLEID[W], z0 = W ? .15 : 0;
  return bau({
    name, latein: "Rupicapra rupicapra", laenge_cm: 115, massstab: 2.9, bauart: "huf",
    rumpf: [[-18.3, 23.6, 18.0, 2.0], [-16.6, 25.7, 15.4, 3.3], [-13, 26.6, 14.2 - z0, 4.0], [-7.5, 26.45, 13.7 - z0, 4.3], [-1, 26.3, 12.9 - z0, 4.4], [3.6, 26.7, 12.8 - z0, 4.0], [6.2, 25.4, 14.2, 3.2], [7.6, 23.2, 16.6, 2.1]],
    hals: [[3.0, 21.4, 4.9, 3.2], [6.6, 24.6, 4.2, 2.8], [9.8, 28.4, 3.1, 2.3], [12.2, 32.0, 2.3, 1.85]], halsweich: 2.6, halsgelenk: [4.4, 21.6], kopfgelenk: [12.3, 32.6], kopfgross: 1.12,
    kopf: [[12.7, 33.4, 1.9, 1.75], [14.15, 32.35, 2.3, 2.0], [15.95, 31.05, 1.85, 1.6], [17.4, 30, 1.35, 1.18], [18.3, 29.35, 1.1, 1.0]],
    backen: [[14.4, 31, .8], [1.9, 1.5, 1.05], -36], nase: [[18.7, 29.35], [.60, .56, .74], -36],
    maul: { x: 16.85, y: x => 28.7 - .70 * (x - 18.3), kinn: 18.25, dick: .50, zunge: [[17.9, 28.5, 0], [.9, .14, .32]] },
    ohr: { ort: [12.2, 36.3, 2.5], hoch: 2.6, breit: 1.12, dick: .22, neig: 20, aus: 24, dreh: 46, spitz: .62, fein: .7 },
    auge: { ort: [15.25, 32.25, 1.6], r: .66, tief: .62, iris: [74, 44, 22], pupille: .46, ring: [14, 10, 9], um: [30, 22, 18], richt: [.42, .08, .90] },
    vorn: { g: [[4.6, 19.2, 2.3], [2.5, 14.4, 2.75], [3.7, 7.6, 2.4], [4.1, 1.4, 2.4]], r: [3.6, 2.15, 1.0, .76], flach: .66, weich: 1.7, fuss: "huf", lang: 2.0, breit: .72, hufhoch: 1.15, afterweit: .95 },
    hinten: { g: [[-14.0, 20.4, 1.9], [-11.0, 15.4, 2.95], [-16.4, 9.0, 2.5], [-15.2, 1.4, 2.5]], r: [4.8, 2.95, 1.05, .76], flach: .64, weich: 1.8, fuss: "huf", lang: 2.0, breit: .72, hufhoch: 1.15, afterweit: .95 },
    teile: [
      { k: "hinten0", z: [[-16.1, 20.2, 1.7], [-13.4, 14.2, 2.75], 3.0, 2.0, .72], w: 2.4, s: 1 }, { k: "hinten2", e: [[-16.75, 9.1, 2.5], [.78, 1.45, .74], 10], w: .9, s: 1 }, { k: "vorn2", e: [[3.8, 7.6, 2.4], [.92, 1.5, .88], 0], w: .9, s: 1 },
      { k: "vorn2", e: [[3.85, 2.5, 2.4], [.90, .9, .85], 0], w: .6, s: 1 }, { k: "hinten2", e: [[-15.5, 2.5, 2.5], [.92, .9, .85], 0], w: .6, s: 1 },
      /* Kieferwinkel: überdeckt den Ansatz des Unterkiefers */
      { k: "kopf", e: [[14.9, 29.75, 0], [2.5, 1.35, 1.2], -40], w: 1.2 },
      /* Stirnwulst, aus dem die Krucken steigen */
      { k: "kopf", e: [[14.5, 34, .55], [1.1, .8, .8], -36], w: 1.0, s: 1 },
    ],
    mittelfuss: [.25, .5],
    schwanz: { g: [[-17.4, 24.0, 0], [-19.1, 23.8, 0], [-20.4, 23.1, 0], [-21.3, 22.0, 0], [-21.8, 20.8, 0], [-22.0, 19.6, 0]], r: [.85, .75, .70, .62, .5, .3] },
    horn: [{ ...ringe(kurve([[14.5, 33.8, .72], [15.0, 35.4, .88], [15.45, 37.0, 1.1], [15.6, 38.4, 1.3], [15.2, 39.5, 1.45], [14.25, 39.85, 1.55], [13.4, 39.3, 1.6], [12.8, 38.45, 1.62]], [.52, .49, .44, .38, .31, .24, .15, .03], 3)), farbe: [30, 26, 25], spitze: [16, 14, 14] }],
    hufe: [32, 28, 26], fein: { pfote: 10.5, ...fein }, beinstrich: [16.5, 13], haarab: .8, kopfmitte: [15.5, 33, 0], mitte: [-1, 20, 0], radius: 44,
    fell(p, n, g, z) {
      const [x, y] = p, s = Math.abs(p[2]), r = z.rauschen, f = r(.9) - .5, f2 = r(.35) - .5, m2 = (F, t) => { a = M(a, F[0], t); b = M(b, F[1], t); };
      const G = Math.max(g.kopf, auf(13.6, 14.8, x) * auf(26, 27.5, y)); let a = K.rumpf[0], b = K.rumpf[1], l = W ? 2.7 : 2.3, d = W ? .56 : .47, dunkel = 0, steif = W ? .10 : .03;
      m2(K.ruecken, auf(.1, .9, n[1] + f2 * .3) * .75); m2(K.flanke, auf(21, 15, y + f2 * 2) * .7); m2(K.flanke, auf(-.55, -.95, n[1]) * .5);
      if (g.hals > 0) { m2(K.hals, g.hals * .7); m2(K.bein, g.hals * auf(19, 15, y) * .7); }
      /* Aalstrich und Gamsbart */
      const aal = auf(1.15, .35, s + f * .3) * auf(.3, .75, n[1]) * (1 - g.kopf) * (1 - g.bein); m2(K.aal, aal); l += aal * (W ? 2.8 * auf(-20, -13, x) : .5); steif += aal * (W ? .48 : .05);
      if (g.bein > 0) { const t = auf(16.8, 11, y + f * 1.5), k = g.bein, tl = auf(19.5, 12.5, y); m2(K.bein, t * k); l += (mi(l, .7, tl) - l) * k; d += (mi(d, .44, t) - d) * k; steif *= 1 - k * t; }
      /* Spiegel: hell unter und neben dem Schwanz, kleiner als beim Reh */
      const sp = auf(-15.4, -16.6, x + f * .5) * auf(1.15, .85, Math.hypot(s / 2.5, (y - 19.4) / 3.8) + f * .15); a = M(a, [206, 186, 156], sp); b = M(b, [240, 228, 206], sp);
      m2(K.keule, auf(-14.5, -17.2, x) * auf(14, 16.5, y) * auf(23.5, 21, y) * (1 - sp) * (W ? .35 : .55));
      if (g.schwanz > 0) { m2(K.aal, g.schwanz); l += (1.6 - l) * g.schwanz; }
      if (G > 0) {
        /* t längs der Kopfachse vom Hinterkopf zur Nase, q quer dazu nach oben */
        const t = (x - 12.7) * .81 - (y - 33.4) * .59, q = (x - 12.7) * .59 + (y - 33.4) * .81; let c = K.gesicht[0], h = K.gesicht[1];
        const st = auf(1.35, .75, s + f * .2) * auf(5.2, 3.0, t) * auf(.4, 1.1, q); c = M(c, K.stirn[0], st * .75); h = M(h, K.stirn[1], st * .75);
        /* Zügel: vom Ohr über das Auge zum Mundwinkel */
        const mit = mi(1.05, .10, auf(-.5, 6.4, t)), breit = mi(.95, .50, auf(1.5, 6.5, t)), zu = auf(breit + .22, breit - .12, Math.abs(q - mit) + f * .18) * auf(.55, .95, s) * auf(6.9, 6.2, t); c = M(c, K.zuegel[0], zu); h = M(h, K.zuegel[1], zu);
        /* dunkler Hinterkopf zwischen den Ohren */
        const hk = auf(1.4, .2, t) * auf(.6, 1.4, q); c = M(c, K.hals[0], hk); h = M(h, K.hals[1], hk);
        a = M(a, c, G); b = M(b, h, G); /* keine Büschel auf den Schnittflächen hinter dem Mundwinkel, sie stünden als Zotteln ab */ const schnitt = x > 15.0 && x < 16.7 && Math.abs(n[0]) > .8 && y < 30.6 ? 1 : 0; l += (mi(.55, W ? 1.6 : 1.25, Math.max(auf(4.5, 1, t), auf(-.2, -1, q) * auf(6.4, 5.4, t))) - l) * G; if (schnitt) l = .3; d += (.36 - d) * G; steif *= 1 - G;
      }
      /* weiße Kehle, nach unten scharf gegen den dunklen Hals */
      if (g.hals > 0 || G > 0) { const ke = auf(.25, 1.1, (x - 10.9) * .75 - (y - 30.6) * .66 + f * .5) * auf(27.6, 28.8, y + f) * (1 - G); a = M(a, K.gesicht[0], ke); b = M(b, K.gesicht[1], ke); }
      return { a, b, l, d, dunkel, steif };
    },
    ohrfell: (rand, innen, y) => innen ? M([150, 124, 98], [228, 210, 180], auf(.25, .8, rand)) : M(K.hals[1], K.zuegel[0], auf(.4, .95, y) * .7),
    wesen: {},
  });
}
module.exports = { gaemse };

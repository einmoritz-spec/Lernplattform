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
  const K = KLEID[W], z0 = W ? .1 : 0;
  return bau({
    name, latein: "Rupicapra rupicapra", laenge_cm: 115, massstab: 2.9, bauart: "huf",
    rumpf: [[-17.5, 23.2, 17.8, 2.0], [-16.0, 25.3, 15.8, 3.2], [-12.8, 26.7, 14.9 - z0, 3.9], [-7.5, 27.0, 14.2 - z0, 4.2], [-1, 27.2, 13.3 - z0, 4.35], [3.4, 27.25, 13.0 - z0, 3.95], [6.0, 26.0, 14.4, 3.2], [7.4, 23.6, 16.8, 2.1]],
    hals: [[3.0, 21.6, 4.9, 3.2], [6.4, 24.9, 4.1, 2.75], [9.6, 28.7, 2.95, 2.2], [12.0, 32.0, 2.15, 1.75]], halsweich: 2.6, halsgelenk: [4.4, 21.6], kopfgelenk: [12.3, 32.6], kopfgross: .97,
    kopf: [[12.7, 33.4, 1.9, 1.75], [14.15, 32.35, 2.25, 2.0], [15.95, 31.05, 1.8, 1.55], [17.4, 30, 1.32, 1.15], [18.3, 29.35, 1.08, 1.0]],
    backen: [[14.4, 31, .8], [1.9, 1.5, 1.0], -36], nase: [[18.7, 29.3], [.58, .55, .74], -36],
    maul: { x: 17.3, y: x => 28.72 - .56 * (x - 18.3), kinn: 18.3, dick: .50, linie: [112, 90, 73], zunge: [[17.9, 28.5, 0], [.8, .12, .3]] },
    ohr: { ort: [12.0, 36.5, 2.45], hoch: 2.9, breit: 1.15, dick: .2, neig: 20, aus: 22, dreh: 46, spitz: .82, fein: .26 },
    auge: { ort: [15.25, 32.25, 1.6], r: .68, tief: .64, iris: [104, 62, 30], pupille: .44, ring: [16, 11, 9], um: [52, 38, 30], richt: [.42, .08, .90] },
    vorn: { g: [[4.4, 19.4, 2.2], [2.5, 14.6, 2.6], [3.6, 7.9, 2.3], [4.0, 1.4, 2.3]], r: [3.4, 1.85, .76, .57], flach: .64, weich: 1.7, fuss: "huf", lang: 1.8, breit: .60, hufhoch: 1.1, afterweit: .82 },
    hinten: { g: [[-13.8, 20.6, 1.9], [-11.2, 15.8, 2.8], [-17.0, 9.7, 2.4], [-15.7, 1.4, 2.4]], r: [4.5, 2.5, .80, .58], flach: .62, weich: 1.8, fuss: "huf", lang: 1.8, breit: .60, hufhoch: 1.1, afterweit: .82 },
    teile: [
      /* Keule bis zum Sitzbein, dann ein langer Keil bis zum Sprunggelenk */
      { k: "hinten0", z: [[-15.3, 20.2, 1.7], [-14.4, 14.6, 2.55], 2.9, 1.7, .72], w: 2.4, s: 1 }, { k: "hinten1", z: [[-13.6, 14.8, 2.6], [-16.4, 11.0, 2.4], 1.9, .95, .74], w: 1.8, s: 1 },
      { k: "hinten2", e: [[-17.4, 9.8, 2.4], [.60, 1.25, .60], 16], w: .8, s: 1 }, { k: "vorn2", e: [[3.75, 7.9, 2.3], [.74, 1.35, .72], 0], w: .9, s: 1 },
      { k: "vorn2", e: [[3.75, 2.5, 2.3], [.70, .85, .66], 0], w: .6, s: 1 }, { k: "hinten2", e: [[-16.0, 2.5, 2.4], [.71, .85, .66], 0], w: .6, s: 1 },
      /* Kieferwinkel: überdeckt den Ansatz des Unterkiefers */
      { k: "kopf", e: [[14.9, 29.85, 0], [2.5, 1.3, 1.15], -40], w: 1.2 }, { k: "kiefer", e: [[18.0, 28.5, 0], [.62, .36, .72], -30], w: .4 },
      /* Stirnwulst, aus dem die Krucken steigen */
      { k: "kopf", e: [[14.5, 34, .55], [1.1, .8, .8], -36], w: 1.0, s: 1 },
    ],
    mittelfuss: [.25, .5],
    schwanz: { g: [[-16.8, 23.8, 0], [-18.3, 23.4, 0], [-19.3, 22.5, 0], [-19.9, 21.4, 0], [-20.2, 20.3, 0], [-20.3, 19.3, 0]], r: [.85, .72, .66, .58, .46, .28] },
    horn: [{ ...ringe(kurve([[14.5, 33.6, .70], [14.9, 35.6, .85], [15.25, 37.6, 1.05], [15.45, 39.5, 1.3], [15.25, 40.7, 1.48], [14.55, 41.3, 1.58], [13.7, 41.05, 1.64], [13.1, 40.35, 1.68], [12.75, 39.65, 1.70]], [.46, .43, .38, .31, .26, .21, .15, .09, .02], 3)), farbe: [34, 30, 28], spitze: [18, 16, 16] }],
    hufe: [32, 28, 26], fein: { pfote: 12, netz: [.50, .34, .20], ...fein }, beinstrich: [18, 13.5], haarab: W ? 1.5 : 2.1, kopfmitte: [15.5, 33.6, 0], mitte: [-1, 20, 0], radius: 44,
    fell(p, n, g, z) {
      const [x, y] = p, s = Math.abs(p[2]), r = z.rauschen, f = r(.9) - .5, f2 = r(.35) - .5, m2 = (F, t) => { a = M(a, F[0], t); b = M(b, F[1], t); };
      let a = K.rumpf[0], b = K.rumpf[1], l = W ? 2.7 : 1.5, d = .52, dunkel = 0, steif = W ? .04 : -.05;
      m2(K.ruecken, auf(.1, .9, n[1] + f2 * .3) * .75); m2(K.flanke, auf(21, 15, y + f2 * 2) * .7); m2(K.flanke, auf(-.55, -.95, n[1]) * .5);
      if (g.hals > 0) { m2(K.hals, g.hals * .7); m2(K.bein, g.hals * auf(19, 15, y) * .7); }
      /* Aalstrich und Gamsbart */
      const aal = auf(1.15, .35, s + f * .3) * auf(.3, .75, n[1]) * (1 - g.kopf) * (1 - g.bein); m2(K.aal, aal * (W ? 1 : .85)); l += aal * (W ? 2.4 * auf(-17, -7, x) : .8 * auf(-18, -12, x)); steif += aal * (W ? .42 : .06);
      if (g.bein > 0) { const t = auf(17.5, 11, y + f * 1.5), k = g.bein; m2(K.bein, t * k); l = mi(l, mi(W ? 2.2 : 1.3, .7, auf(18.5, 13.5, y)), k); d = mi(d, .44, t * k); steif = mi(steif, -.06, k); }
      /* Spiegel: hell unter und neben dem Schwanz, kleiner als beim Reh */
      const sp = auf(-14.8, -16.0, x + f * .5) * auf(1.15, .85, Math.hypot(s / 2.5, (y - 19.4) / 3.8) + f * .15); a = M(a, [206, 186, 156], sp); b = M(b, [240, 228, 206], sp);
      m2(K.keule, auf(-13.5, -16.4, x) * auf(14, 16.5, y) * auf(23.5, 21, y) * (1 - sp) * (W ? .35 : .45));
      if (g.schwanz > 0) { m2(K.aal, auf(.08, .45, g.schwanz)); l = mi(l, 2.6, g.schwanz); d = mi(d, .40, g.schwanz); }
      /* Muskeln als Licht und Schatten, dazu feine Strähnen: so wirkt das kurze Fell nicht glatt */
      const fleck = (cx, cy, rx, ry, w) => { const c = Math.cos(w), q = Math.sin(w), X = x - cx, Y = y - cy; return auf(1, .1, Math.hypot((X * c + Y * q) / rx, (Y * c - X * q) / ry)) * auf(.5, 1.6, s); };
      const ton = 1 + (r(1.7) - .5) * .16 + (r(3.1) - .5) * .10 + (1 - g.kopf) * (W ? .7 : 1) * (.18 * fleck(3.4, 20.5, 2.5, 5, .25) - .17 * fleck(-.4, 19, 1.8, 6, .2) + .10 * fleck(-5, 21.5, 4.2, 3.2, 0) - .13 * fleck(-9.4, 17.8, 2.1, 4.4, -.35) + .17 * fleck(-13.4, 19.6, 3, 4.4, -.3) - .12 * fleck(-2, 14.6, 8, 1.8, 0));
      a = a.map(v => v * ton); b = b.map(v => v * ton);
      if (g.kopf > 0 || g.hals > 0) {
        /* t längs der Kopfachse vom Hinterkopf zur Nase, q quer dazu nach oben. Das Weiß endet scharf hinter Kiefer und Ohr */
        const t = (x - 12.7) * .81 - (y - 33.4) * .59, q = (x - 12.7) * .59 + (y - 33.4) * .81, gr = mi(0, 1.0, auf(-2.6, .9, q)), G = auf(-.14, .14, t - gr + f * .25) * auf(-3.35, -3.05, q + f * .2);
        /* Zügel: vom Ohr über das Auge zum Mundwinkel */
        const mit = mi(1.0, .10, auf(-.5, 6.4, t)), breit = mi(.86, .50, auf(1.5, 6.5, t)), zu = auf(breit + .16, breit - .10, Math.abs(q - mit) + f * .12) * auf(.55, .95, s) * auf(7.2, 6.6, t) * auf(-.6, .1, t);
        if (G > 0) {
          let c = K.gesicht[0], h = K.gesicht[1]; const st = auf(1.35, .75, s + f * .2) * auf(5.2, 3.0, t) * auf(.4, 1.1, q); c = M(c, K.stirn[0], st * .75); h = M(h, K.stirn[1], st * .75);
          /* heller Fleck über dem Auge */
          const fl = auf(1.1, .75, Math.hypot((t - 2.3) / .72, (q - 1.62) / .34)) * auf(.7, 1.0, s); c = M(c, K.stirn[1], fl); h = M(h, K.stirn[1], fl);
          a = M(a, c, G); b = M(b, h, G);
        }
        m2(K.zuegel, zu * (1 - auf(1.1, .75, Math.hypot((t - 2.3) / .72, (q - 1.62) / .34)) * auf(.7, 1.0, s)));
        /* am Rand zum Weiß und unter der Kehle kurz, sonst ragen dunkle Büschel hinein */
        const u = Math.max(g.kopf, G, auf(1.6, .9, Math.abs(t - gr)) * auf(-4.4, -3.6, q), auf(-5.4, -4.4, q) * auf(.8, 1.8, t)); l = mi(l, .6, auf(.1, .7, u)); d = mi(d, .36, u); steif = mi(steif, -.1, u);
      }
      return { a, b, l, d, dunkel, steif };
    },
    ohrfell: (rand, innen, y) => innen ? M([150, 124, 98], [200, 178, 148], auf(.25, .8, rand)) : M(K.hals[1], K.zuegel[0], auf(.4, .95, y) * .7),
    /* Liegen: Knie nach vorn an den Bauch, Hinterfüße darunter, Ellbogen am Körper. So bleibt die Keule geschlossen */
    wesen: { bauch: W ? 8.3 : 7.9, formen: { liegen: { fuss: [5, .3], lauf: [{ n: -1.571, k: 1.15, kipp: 0, pol: [-.6, -.2, .1] }, { n: 0, k: 0, kipp: 1.276, pol: [1, 0, .2] }] } } },
  });
}
module.exports = { gaemse };

/* Löffelente: riesiger Löffelschnabel (länger als der Kopf, zur Spitze doppelt so breit), flacher Kopf, der tief vor der Brust sitzt, Schnabel zum Wasser geneigt. Erpel: flaschengrüner Kopf, gelbes Auge,
   weiße Brust, kastanienbraune Flanken und Bauch, weißer Fleck vor dem schwarzen Heck, dunkler Rücken, lange schwarzweiße Schulterfedern, hellblauer Vorderflügel.
   Kleider: "" Erpel, "w" Weibchen (braun, Schnabel mit orangen Rändern), "schlicht" Erpel im Schlichtkleid (dunkler Kopf, rötliche Flanken, gelbes Auge) */
"use strict";
const { auf, V } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js"), G = require("./_gruendel1.js");
module.exports = kleid => {
const erpel = !kleid, schl = kleid === "schlicht";
const WEISS = [236, 234, 228], SCHWARZ = [20, 22, 24], GRUEN = [16, 74, 52], GRUEND = [8, 34, 30];
function farbeE({ teil, p, x, y, u, v, z, r }) {
  if (teil === "kopf" || teil === "hals" && y > -5.4 + (z - .5) * .3) {
    let c = V.mi(GRUEND, GRUEN, .35 + .65 * z); c = V.mi(c, [16, 22, 26], Math.max(auf(1.2, 2.8, y), auf(.4, 1.8, x)) * .75); c = V.mi(c, [30, 36, 70], auf(-2.6, -4.4, x) * .4);
    return { c, rand: [24, 108, 76], randb: z > .4 ? .2 : 0, typ: 0, franse: .75, breit: .22, heb: .1, kehle: auf(-1.2, -2.2, y) };
  }
  if (teil === "steiss" || teil === "buerzel" || u < 1.35) return { c: V.mi(SCHWARZ, [30, 42, 40], z), typ: 0, rand: [42, 62, 56], randb: z > .6 ? .12 : 0, franse: .35, breit: .42, heb: .06 };
  if (teil === "ruecken") {
    if (u > 4.9) return { c: V.mi(WEISS, [220, 216, 206], z), typ: 0, franse: .45, breit: .4, heb: .08 };
    return { c: V.mi([52, 44, 38], [34, 30, 28], z), typ: 0, rand: [118, 104, 90], randb: .14, franse: .35, breit: .42, heb: .1 };
  }
  /* weiße Brust bis zur scharfen Kante, weißer Fleck vor dem Heck, dazwischen kastanienbraun */
  if (u - .25 * v > 4.7 || u < 2.15) return { c: V.mi(WEISS, [222, 220, 212], z * .7), typ: 0, franse: .45, breit: .4, heb: .08 };
  const c = V.mi([88, 42, 28], [94, 45, 30], z);
  if (teil === "hose") return { c, franse: .7, breit: .34, heb: .16, typ: 0 };
  return { c, typ: 0, franse: .4, breit: .46, heb: .05 };
}
const braunW = G.braun({
  dunkel: schl ? [46, 32, 26] : [64, 46, 34], mittel: schl ? [92, 54, 36] : [124, 94, 66], hell: schl ? [142, 100, 72] : [186, 154, 114], saum: schl ? [142, 104, 78] : [178, 148, 112], bauch: schl ? [110, 58, 38] : [172, 136, 96], heck: [224, 212, 186],
  kopf: schl ? [84, 74, 62] : [168, 138, 104],
  gesicht: ({ x, y, z, c }) => {
    const [auge] = G.zug(x, y, [[1.8, .2], [0, 0], [-4.0, -.4]]);
    if (schl) return { typ: 1, c: V.mi([66, 62, 52], [104, 92, 76], z * (y < 0 ? 1 : .4)), mc: [30, 32, 28] };
    if (y > 1.25 - .1 * Math.abs(x)) return { c: V.mi([80, 58, 40], [110, 84, 58], z), typ: 0 };
    if (auge < .4) return { c: V.mi([96, 72, 50], [122, 94, 66], z), typ: 0 };
    return { typ: 1, c, mc: [96, 72, 50] };
  }
});
/* Schnabel: schwarz beim Erpel; Weibchen graubraun mit orangen Rändern und Unterschnabel */
const schnabelfarbe = erpel ? ({ t, h }) => V.mi([24, 24, 28], [36, 36, 42], h * .5) : ({ t, h, w, oben }) => V.mi([184, 112, 58], schl ? [62, 56, 44] : [92, 76, 56], oben ? auf(.1, .5, h) + (schl ? .3 * auf(.3, .1, h) : 0) : schl ? .45 : .15);
const E_ = { rueck: [52, 44, 38], rand: [150, 136, 118], dunkel: [28, 25, 24], deck: [132, 166, 202], bug: [112, 144, 188] }, W_ = { rueck: [80, 60, 44], rand: [154, 128, 94], dunkel: [46, 34, 24], deck: schl ? [108, 134, 168] : [86, 80, 78] };
const glsl = G.glsl({
  ...(erpel ? E_ : W_), hs: [88, 74, 62], spiegel: [[20, 132, 78], [12, 96, 70]], vorn: [236, 234, 228], hinten: [236, 234, 228],
  buerzel: erpel ? "SZ*1.4" : "mix(RU,RA,smoothstep(.7,.9,kr))",
  /* Erpel: dunkler Rücken (i 0), vorn eine ruhige weiße Fläche (i 1), hinten lange schwarze (i 2) mit zwei weißen Federn (i 7) */
  schulter: erpel ? "if(i<.5)c=mix(SZ*1.5,RU*.8,h1*.4);else if(i<1.5)c=WE;else if(i<6.5)c=SZ*1.3;else{c=WE;c=mix(c,SZ*1.3,smoothstep(.1,.05,ax));}" : G.SCHULTER_BRAUN,
  schwanz: erpel ? "c=mix(WE*.95,SZ*1.6,smoothstep(2.4,3.,3.-i)*.8);c=mix(c,DU*1.2,smoothstep(.6,.95,r)*.2);" : "c=mix(RU,RA,smoothstep(.45,.8,r));c=mix(c,WE*.8,smoothstep(.5,2.,i)*.6);"
}, { bauch: erpel ? [.20, .06, .025] : [.50, .36, .22], lid: erpel ? [[.004, .020, .014], [.008, .050, .030]] : [[.10, .07, .045], [.24, .18, .11]], glanz: erpel ? [.9, 1.15, 1.05] : [1, 1, 1], hornglanz: .5 });
const art = { name: "Löffelente", laenge_cm: 50, spannweite_cm: 77, mcm: .1928,
  ...schwimmer({ farbe: erpel ? farbeE : braunW, schnabelfarbe, gruendelt: true, saat: 23, gewichte: { tauchen: 0 }, beinfarbe: [220, 96, 34], lippe: erpel ? [30, 30, 32] : [190, 110, 50],
    kopfmitte: [15.0, 28.5], kopf: erpel ? .98 : .95, kopfbreit: .94, kopfneig: -.17, halsdick: 1.02, breit: erpel ? 1 : .96, auge: .56,
    iris: erpel ? [240, 190, 30] : schl ? [232, 166, 36] : [150, 92, 40], pupille: .44, wl: 10.6,
    /* flacher, langer Schädel */
    schaedel: (p, { kugel, kegel, weich, KB }) => { const q = [p[0], p[1], Math.abs(p[2])];
      let d = kugel(p, [6.0, 33.45, 0], [3.8, 2.85, 2.75 * KB], -.04); d = weich(d, kugel(p, [6.4, 32.0, 0], [3.45, 2.8, 2.9 * KB], -.05), 1.4); d = weich(d, kugel(p, [8.4, 32.6, 0], [2.3, 1.75, 1.8 * KB], -.3), 1.5);
      d = weich(d, kegel(p, [8.6, 32.3, 0], [9.8, 32.2, 0], 1.6, 1.2)[0], .9);
      return -weich(-d, kugel(q, [7.75, 34.05, 3.05 * KB], [1.2, .75, .75], 0), .6); },
    augenort: [7.5, 33.9],
    /* Löffel: flach, zur Spitze stark verbreitert, rund geschlossen */
    schnabelform: { lang: 9.2, rund: .82, eck: .7, kante: [[0, 0], [.35, -.55], [.75, -1.1], [1, -1.6]], oben: [[0, 2.45], [.15, 2.1], [.38, 1.45], [.62, 1.05], [.85, .95], [1, .75]], unten: [[0, 1.05], [.3, .85], [.7, .72], [1, .45]],
      breit: [[0, 1.15], [.25, 1.15], [.5, 1.75], [.72, 2.55], [.88, 2.8], [1, 2.45]] },
    vh: { schlaf: { kd: 2.8, kn: -.3, hv: -7.0, hh: -1.4, hs: 2.0 } },
    spann: 41.6, arm: .79, hand: .94, tief: .63, schwanz: 9.0 }, kleid),
  glsl };
if (erpel) {
  G.lagen(art, (u, a) => a > .62 ? 0 : u < 11 ? 1 : 2);
  G.feder(art, 7, [8.5, .60], [19.0, .36], .55, 1.5); G.feder(art, 7, [12.0, .34], [21.0, .24], .42, 1.45);
}
return art;
};

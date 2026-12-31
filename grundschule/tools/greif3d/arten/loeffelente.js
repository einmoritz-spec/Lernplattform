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
  if (u + (r - .5) * .2 - .25 * v > 4.7 || u + (r - .5) * .15 < 2.15) return { c: V.mi(WEISS, [222, 220, 212], z * .7), typ: 0, franse: .45, breit: .4, heb: .08 };
  const c = V.mi(V.mi([112, 50, 28], [90, 38, 22], z), [134, 70, 36], r * .35);
  if (teil === "hose") return { c, franse: .7, breit: .34, heb: .16, typ: 0 };
  return { c, typ: 0, rand: [164, 96, 54], randb: z > .55 ? .1 : 0, franse: .55, breit: .42, heb: .08 };
}
const braunW = G.braun({
  dunkel: schl ? [46, 32, 26] : [64, 46, 34], mittel: schl ? [106, 62, 40] : [134, 102, 70], hell: schl ? [142, 100, 72] : [186, 154, 114], saum: schl ? [176, 134, 100] : [212, 184, 144], bauch: schl ? [142, 76, 46] : [198, 158, 112], heck: [224, 212, 186],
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
const schnabelfarbe = erpel ? ({ t, h }) => V.mi([24, 24, 28], [36, 36, 42], h * .5) : ({ t, h, w, oben }) => V.mi([214, 126, 50], schl ? [62, 56, 44] : [92, 76, 56], oben ? auf(.1, .5, h) + (schl ? .3 * auf(.3, .1, h) : 0) : schl ? .45 : .15);
const E_ = { rueck: [52, 44, 38], rand: [150, 136, 118], dunkel: [28, 25, 24], deck: [132, 166, 202], bug: [112, 144, 188] }, W_ = { rueck: [88, 68, 48], rand: [190, 162, 122], dunkel: [50, 36, 26], deck: schl ? [124, 152, 188] : [128, 138, 152] };
const glsl = G.glsl({
  ...(erpel ? E_ : W_), hs: [88, 74, 62], spiegel: [[20, 132, 78], [12, 96, 70]], vorn: [236, 234, 228], hinten: [236, 234, 228],
  buerzel: erpel ? "SZ*1.4" : "mix(RU,RA,smoothstep(.7,.9,kr))",
  /* Erpel: oben dunkel, darunter weiße Federn, dann lange schwarze mit weißem Schaftstreif */
  schulter: erpel ? "c=mix(SZ*1.4,RU*.8,h1*.5);if(i>1.5){c=SZ*1.3;c=mix(c,WE,smoothstep(.3,.18,ax/max(pr,.3)));}if(i>3.5&&h1>.4)c=mix(c,WE,.85);" : G.SCHULTER_BRAUN,
  schwanz: erpel ? "c=mix(WE*.95,SZ*1.6,smoothstep(2.4,3.,3.-i)*.8);c=mix(c,DU*1.2,smoothstep(.6,.95,r)*.2);" : "c=mix(RU,RA,smoothstep(.45,.8,r));c=mix(c,WE*.8,smoothstep(.5,2.,i)*.6);"
}, { bauch: erpel ? [.20, .06, .025] : [.50, .36, .22], lid: erpel ? [[.004, .020, .014], [.008, .050, .030]] : [[.10, .07, .045], [.24, .18, .11]], glanz: erpel ? [.9, 1.15, 1.05] : [1, 1, 1], hornglanz: .5 });
return { name: "Löffelente", laenge_cm: 50, spannweite_cm: 77, mcm: .1928,
  ...schwimmer({ farbe: erpel ? farbeE : braunW, schnabelfarbe, gruendelt: true, saat: 23, gewichte: { tauchen: 0 }, beinfarbe: [220, 96, 34], lippe: erpel ? [30, 30, 32] : [190, 110, 50],
    kopfmitte: [14.5, 27.3], kopf: erpel ? .98 : .95, kopfbreit: .94, kopfneig: -.17, halsdick: 1.02, breit: erpel ? 1 : .96, auge: .56,
    iris: erpel ? [240, 190, 30] : schl ? [232, 166, 36] : [150, 92, 40], pupille: .44, wl: 10.6,
    /* flacher, langer Schädel */
    schaedel: (p, { kugel, kegel, weich, KB }) => { const q = [p[0], p[1], Math.abs(p[2])];
      let d = kugel(p, [6.0, 33.45, 0], [3.8, 2.85, 2.75 * KB], -.04); d = weich(d, kugel(p, [6.4, 32.0, 0], [3.45, 2.8, 2.9 * KB], -.05), 1.4); d = weich(d, kugel(p, [8.4, 32.6, 0], [2.3, 1.75, 1.8 * KB], -.3), 1.5);
      d = weich(d, kegel(p, [8.6, 32.3, 0], [9.8, 32.2, 0], 1.6, 1.2)[0], .9);
      return -weich(-d, kugel(q, [7.75, 34.05, 3.05 * KB], [1.2, .75, .75], 0), .6); },
    augenort: [7.5, 33.9],
    /* Löffel: flach, zur Spitze stark verbreitert, rund geschlossen */
    schnabelform: { lang: 9.2, rund: .82, eck: .7, kante: [[0, 0], [.35, -.55], [.75, -1.1], [1, -1.6]], oben: [[0, 2.0], [.15, 1.65], [.38, 1.18], [.62, .95], [.85, .92], [1, .75]], unten: [[0, 1.05], [.3, .85], [.7, .72], [1, .45]],
      breit: [[0, 1.05], [.25, 1.0], [.5, 1.35], [.72, 1.95], [.88, 2.15], [1, 1.9]] },
    spann: 41.6, arm: .79, hand: .94, tief: .63, schwanz: 9.0 }, kleid),
  glsl };
};

/* Eiderente. Gerüst _schwimmer.js, Muster _meerenten.js. Groß und wuchtig, langer Keilkopf: flacher Scheitel, Stirn und Schnabel eine gerade Linie, der Schnabel reicht hoch in die Stirn.
   Erpel: oben weiß, Flanken, Bauch und Heck schwarz, schwarze Kappe, hellgrüner Nacken, rosig getönte Brust, weißer Fleck am Heck, Schnabel graugrün. Weibchen: dunkelbraun mit dichter schwarzer Bänderung.
   Kleider: "" Erpel, "w" Weibchen */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js"), { glsl } = require("./_meerenten.js");
module.exports = kleid => {
const erpel = !kleid;
const SZ = [18, 17, 19], WS = [238, 237, 231];
function farbeE({ teil, p, x, y, u, v, z, r }) {
  if (teil === "kopf" || teil === "hals" && y > -7) {
    /* Kappe: vom Schnabel übers Auge in den Nacken, hinten schmaler; in der Mitte ein weißer Keil */
    if (y > -.35 + .02 * x && y > -.9 - .25 * x && x > -5.0) { if (y > 1.3 && x < -2.2) return { c: WS, typ: 0, franse: .5, breit: .24, heb: .05 }; return { c: V.mi(SZ, [28, 26, 32], z), typ: 0, franse: .5, breit: .22, heb: .08 }; }
    const gr = auf(-1.9, -3.2, x) * auf(.9, -.2, y) * auf(-4.6, -3.2, y);
    return { c: V.mi(V.mi(WS, [226, 226, 218], z), [158, 200, 132], gr), typ: 0, franse: .6, breit: .24, heb: .08, kehle: auf(-1.2, -2.2, y) };
  }
  if (teil === "hose") return { c: SZ, franse: .5, breit: .34, heb: .12, typ: 0 };
  /* Brust: weiß mit Rosaton, unten scharfe Grenze zum schwarzen Bauch */
  const brust = u + .9 * v + (r - .5) * .15;
  if (u > 4.3 && p[1] > 14.2 - .2 * (p[0] - 8) || teil === "hals") return { c: V.mi(V.mi(WS, [236, 206, 178], auf(4.6, 5.6, u) * auf(29, 22, p[1])), [222, 214, 204], z * .5), typ: 0, franse: .5, breit: .42, heb: .08 };
  if (teil === "ruecken" && u > 1.9) return { c: V.mi(WS, [220, 219, 212], z), typ: 0, franse: .4, breit: .44, heb: .08 };
  /* weißer Fleck an der Flanke vor dem Heck */
  if (Math.hypot((p[0] + 9.6) / 2.6, (p[1] - 15.0) / 2.4) < 1 && teil !== "steiss") return { c: WS, typ: 0, franse: .4, breit: .4, heb: .06 };
  return { c: V.mi(SZ, [30, 27, 29], z), typ: 0, franse: .45, breit: .44, heb: .08 };
}
function farbeW({ teil, p, x, y, u, v, z, r }) {
  const DU = [38, 26, 20], BR = [104, 72, 46], HE = [148, 110, 74];
  if (teil === "kopf" || teil === "hals" && y > -7) {
    const zuegel = Math.abs(y - .1 + .04 * x) < .45 && x > -2.5 && x < 2.5, scheitel = y > 1.2;
    let c = V.mi([128, 96, 68], [152, 118, 84], z); if (Math.abs(y - .75 + .05 * x) < .3 && x > -3 && x < 2) c = [182, 152, 112]; if (zuegel) c = V.mi(c, DU, .45); if (scheitel) c = V.mi(c, DU, .55);
    return { c, typ: 1, mc: [62, 42, 30], w: .9, franse: .7, breit: .2, heb: .1, kehle: auf(-1.2, -2.2, y) };
  }
  if (teil === "hose") return { c: V.mi(BR, DU, z), typ: 1, mc: DU, w: 1, franse: .7, breit: .34, heb: .14 };
  if (teil === "ruecken") return { c: DU, typ: 0, rand: V.mi(HE, BR, z), randb: .24, franse: .3, breit: .44, heb: .1 };
  /* Querbänder an Brust und Flanken */
  return { c: V.mi(BR, HE, z * .7), typ: z > .1 ? 1 : 0, mc: DU, w: mi(.7, 1.15, auf(3.5, 6, u)), rand: [164, 128, 90], randb: .12, franse: .35, breit: .46, heb: .12 };
}
const schnabelfarbe = erpel ? ({ t, h }) => { const c = V.mi([182, 168, 92], [130, 138, 112], auf(.12, .55, t)); return t > .9 ? [200, 196, 160] : V.mi(c, [112, 118, 98], auf(.35, .1, h) * auf(.3, .7, t)); } : ({ t }) => V.mi([70, 68, 62], t > .9 ? [148, 142, 116] : [92, 90, 80], auf(.1, .5, t));
const F = erpel ? { hs: [26, 24, 26], unter: [88, 84, 82], arm: [24, 22, 24], gross: [24, 22, 24], deck: WS, schirm: [236, 235, 228], schirmrand: [214, 212, 205], schulter: WS, schulteroben: [232, 231, 224], schwanz: [30, 28, 30], bauch: [.05, .045, .05] }
  : { hs: [40, 30, 24], unter: [98, 80, 62], arm: [46, 34, 28], spiegel: [[52, 34, 46], 2, 11], gross: [92, 62, 40], deck: [68, 46, 32], schirm: [62, 42, 30], schirmrand: [132, 92, 56], schulter: [66, 44, 30], schulteroben: [52, 36, 26], rand: [158, 114, 72], randst: .9, schwanz: [70, 54, 42], bauch: [.12, .075, .045] };
return { name: "Eiderente", laenge_cm: erpel ? 63 : 60, spannweite_cm: 100, mcm: 0.141,
  ...schwimmer({ farbe: erpel ? farbeE : farbeW, schnabelfarbe, taucht: true, saat: 42, wl: 11.6,
    kopfmitte: [14.2, 27.0], kopf: 1.06, halsdick: 1.32, breit: 1.05,
    /* Keil: flacher Scheitel hinten hoch, von dort gerade zur Schnabelspitze */
    schaedel: (p, { kugel, kegel, weich, KB }) => { const q = [p[0], p[1], Math.abs(p[2])];
      let d = kugel(p, [5.2, 33.55, 0], [3.7, 2.7, 2.6], -.06); d = weich(d, kugel(p, [6.0, 31.9, 0], [3.5, 2.8, 2.75], -.05), 1.4);
      d = weich(d, kegel(p, [6.4, 34.3, 0], [11.0, 32.75, 0], 1.85, .85)[0], 1.1); d = weich(d, kegel(p, [8.0, 32.2, 0], [11.0, 32.0, 0], 1.6, .9)[0], .9);
      return -weich(-d, kugel(q, [7.55, 34.05, 2.85], [1.1, .65, .7], 0), .5); },
    auge: .48, augenort: [7.0, 33.85], iris: [34, 24, 18], pupille: .65,
    schnabelform: { x: 9.2, lang: 7.6, ab: 10.4, rund: .9, kante: [[0, .1], [.4, -.5], [1, -1.25]], oben: [[0, 2.45], [.22, 1.95], [.5, 1.3], [.8, .8], [1, .48]], unten: [[0, 1.0], [.4, .7], [1, .25]], breit: [[0, 1.25], [.4, 1.05], [.75, .92], [1, .88]] }, winkel: 9.3, lippe: erpel ? [90, 92, 74] : [44, 40, 34],
    spann: 43, arm: .82, hand: .96, tief: .62, schwanz: 9, schwanzrichtung: [-.99, .08],
    beinfarbe: erpel ? [150, 150, 92] : [118, 112, 78], gewichte: { gruendeln: 0, picken: 0, tauchen: 4, fluegelschlagen: .7 } }, kleid),
  glsl: glsl(F) };
};

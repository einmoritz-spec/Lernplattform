/* Eiderente. Gerüst _schwimmer.js, Muster _meerenten.js. Groß und wuchtig, langer Keilkopf: flacher Scheitel, Stirn und Schnabel eine gerade Linie, der Schnabel reicht hoch in die Stirn.
   Erpel: oben weiß, Flanken, Bauch und Heck schwarz, schwarze Kappe, hellgrüner Nacken, rosig getönte Brust, weißer Fleck am Heck, Schnabel graugrün. Weibchen: dunkelbraun mit dichter schwarzer Bänderung.
   Kleider: "" Erpel, "w" Weibchen */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js"), { glsl } = require("./_meerenten.js");
module.exports = kleid => {
const erpel = !kleid;
const SZ = [18, 17, 19], WS = [238, 237, 231];
const linie = x => 16.3 + .06 * x, fleck = p => Math.hypot((p[0] + 9.3) / 2.5, (p[1] - 15.4) / 2.4);
function farbeE({ teil, p, x, y, u, v, z, r }) {
  if (teil === "kopf" || teil === "hals" && y > -7) {
    /* Kappe: vom Schnabel übers Auge in den Nacken, hinten schmaler; in der Mitte ein weißer Keil */
    if (y > -.35 + .02 * x && y > -.9 - .25 * x && x > -5.0) { if (y > 1.3 && x < -2.2) return { c: WS, typ: 0, franse: .5, breit: .24, heb: .05 }; return { c: V.mi(SZ, [28, 26, 32], z), typ: 0, franse: .5, breit: .22, heb: .08 }; }
    const gr = auf(-2.7, -3.6, x) * auf(.3, -.6, y) * auf(-3.9, -2.9, y);
    return { c: V.mi(V.mi(WS, [226, 226, 218], z), [190, 210, 176], gr), typ: 0, franse: .6, breit: .24, heb: .08, kehle: auf(-1.2, -2.2, y) };
  }
  if (teil === "hose") return { c: SZ, franse: .5, breit: .34, heb: .12, typ: 0 };
  /* Brust weiß mit Rosaton; darunter eine gerade Linie: oben weiß, unten schwarz */
  if (teil === "hals" || p[1] > linie(p[0]) && u > 1.9) if (u > 4.3 || teil === "hals") return { c: V.mi(V.mi(WS, [236, 206, 178], auf(4.6, 5.6, u) * auf(29, 22, p[1])), [222, 214, 204], z * .5), typ: 0, franse: .5, breit: .42, heb: .08 };
  if (p[1] > linie(p[0]) && u > 1.9) return { c: V.mi(WS, [220, 219, 212], z), typ: 0, franse: .4, breit: .44, heb: .08 };
  /* weißer Fleck an der Flanke vor dem Heck */
  if (fleck(p) < 1) return { c: WS, typ: 0, franse: .15, breit: .36, heb: .02 };
  return { c: V.mi(SZ, [30, 27, 29], z), typ: 0, franse: .45, breit: .44, heb: .08 };
}
function farbeW({ teil, p, x, y, u, v, z, r }) {
  const DU = [38, 26, 20], BR = [92, 70, 50], HE = [132, 106, 80];
  if (teil === "kopf" || teil === "hals" && y > -7) {
    const zuegel = Math.abs(y - .1 + .04 * x) < .45 && x > -2.5 && x < 2.5, scheitel = y > 1.2;
    let c = V.mi([128, 96, 68], [152, 118, 84], z); if (Math.abs(y - .75 + .05 * x) < .3 && x > -3 && x < 2) c = [182, 152, 112]; if (zuegel) c = V.mi(c, DU, .45); if (scheitel) c = V.mi(c, DU, .55);
    return { c, typ: 1, mc: [62, 42, 30], w: .9, franse: .7, breit: .2, heb: .1, kehle: auf(-1.2, -2.2, y) };
  }
  if (teil === "hose") return { c: V.mi(BR, DU, z), typ: 1, mc: DU, w: 1, franse: .7, breit: .34, heb: .14 };
  if (teil === "ruecken") return { c: DU, typ: 0, rand: V.mi(HE, BR, z), randb: .24, franse: .3, breit: .44, heb: .1 };
  /* Querbänder an Brust und Flanken */
  return { c: V.mi(BR, HE, z * .7), typ: z > .1 ? 1 : 0, mc: DU, w: mi(.7, 1.15, auf(3.5, 6, u)), rand: [138, 110, 82], randb: .10, franse: .35, breit: .46, heb: .12 };
}
const schnabelfarbe = erpel ? ({ t, h }) => t > .9 ? [196, 196, 168] : V.mi(V.mi([162, 164, 130], [132, 142, 118], auf(.12, .55, t)), [104, 112, 98], auf(.35, .1, h) * auf(.3, .7, t)) : ({ t }) => V.mi([70, 68, 62], t > .9 ? [148, 142, 116] : [92, 90, 80], auf(.1, .5, t));
const F = erpel ? { hs: [26, 24, 26], unter: [88, 84, 82], arm: [24, 22, 24], gross: [24, 22, 24], deck: WS, schirm: [236, 235, 228], schirmrand: [214, 212, 205], schulter: WS, schulterunten: [232, 231, 224], schwanz: [30, 28, 30], bauch: [.05, .045, .05] }
  : { hs: [40, 30, 24], unter: [98, 80, 62], arm: [46, 34, 28], spiegel: [[52, 34, 46], 2, 11], gross: [92, 62, 40], deck: [68, 46, 32], schirm: [62, 42, 30], schirmrand: [112, 84, 58], schulter: [66, 44, 30], schulterunten: [52, 36, 26], rand: [134, 104, 76], randst: .8, schwanz: [70, 54, 42], bauch: [.12, .075, .045] };
return { name: "Eiderente", laenge_cm: erpel ? 63 : 60, spannweite_cm: 100, mcm: 0.141,
  ...schwimmer({ farbe: erpel ? farbeE : farbeW, schnabelfarbe, taucht: true, saat: 42, wl: 11.6,
    kopfmitte: [14.3, 26.4], kopf: 1.06, halsdick: 1.6, breit: 1.1, masche: .39,
    achse: [[-14.5, 14.4, 1.7, 2.3, 2.7], [-11.2, 13.9, 3.6, 4.4, 5.0], [-6.6, 13.5, 5.8, 6.8, 7.2], [-1, 13.6, 7.2, 8.0, 8.2], [4.6, 14.6, 7.4, 8.2, 8.0], [9.2, 17.4, 6.4, 7.0, 6.6], [12.1, 21.4, 4.7, 4.7, 4.7], [13.2, 25.0, 3.7, 3.7, 3.7]],
    laenge: ({ p, kopf, L }) => !kleid && kopf < .5 && (Math.abs(p[1] - linie(p[0])) < .7 || Math.abs(fleck(p) - 1) < .3) ? Math.min(L, .85) : L,
    /* Stirnlappen: der Schnabel läuft beiderseits weit in die Stirn hinauf */
    kuppeln: [1, -1].map(s => ({ m: [9.7, 34.28, s * 1.0], r: [2.0, .48, .5], w: -.45, farbe: erpel ? [160, 162, 130] : [80, 78, 66] })),
    /* Keil: flacher Scheitel hinten hoch, von dort gerade zur Schnabelspitze */
    schaedel: (p, { kugel, kegel, weich, KB }) => { const q = [p[0], p[1], Math.abs(p[2])];
      let d = kugel(p, [5.2, 33.55, 0], [3.7, 2.7, 2.6], -.06); d = weich(d, kugel(p, [6.0, 31.9, 0], [3.5, 2.8, 2.75], -.05), 1.4);
      d = weich(d, kegel(p, [6.4, 34.3, 0], [11.0, 32.75, 0], 1.85, .85)[0], 1.1); d = weich(d, kegel(p, [8.0, 32.2, 0], [11.0, 32.0, 0], 1.6, .9)[0], .9);
      return -weich(-d, kugel(q, [7.55, 34.05, 2.85], [1.1, .65, .7], 0), .5); },
    auge: .48, augenort: [7.0, 33.85], iris: [34, 24, 18], pupille: .65,
    schnabelform: { x: 9.2, lang: 7.6, ab: 10.0, rund: .9, kante: [[0, .1], [.4, -.5], [1, -1.25]], oben: [[0, 2.6], [.22, 2.05], [.5, 1.3], [.8, .8], [1, .48]], unten: [[0, 1.0], [.4, .7], [1, .25]], breit: [[0, 1.25], [.4, 1.05], [.75, .92], [1, .88]] }, winkel: 9.3, lippe: erpel ? [90, 92, 74] : [44, 40, 34],
    vh: { schlaf: { kd: 2.6, kn: -.3, hv: -6.0, hh: -1.6, hs: 2.4 }, putz: { ruecken: { hh: -2.4, hs: 2.4 } } },
    spann: 43, arm: .82, hand: .96, tief: .62, schwanz: 9, schwanzrichtung: [-.99, .08],
    beinfarbe: erpel ? [150, 150, 92] : [118, 112, 78], gewichte: { gruendeln: 0, picken: 0, tauchen: 4, fluegelschlagen: .7 } }, kleid),
  glsl: glsl(F) };
};

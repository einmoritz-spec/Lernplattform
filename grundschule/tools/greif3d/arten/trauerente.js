/* Trauerente. Gerüst _schwimmer.js, Muster _meerenten.js. Rundliche Meerente mit rundem Kopf und spitzem, oft angehobenem Schwanz.
   Erpel: ganz schwarz, schwarzer Höcker am Schnabelansatz, davor gelboranger Fleck, schmaler gelber Lidring. Weibchen: dunkelbraun, dunkle Kappe, helle Wange und helle Halsseite, Schnabel dunkel ohne Höcker.
   Kleider: "" Erpel, "w" Weibchen */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js"), { glsl } = require("./_meerenten.js");
module.exports = kleid => {
const erpel = !kleid;
function farbeE({ teil, y, z, r, u }) {
  const c = V.mi([13, 13, 15], [25, 24, 27], z);
  if (teil === "kopf" || teil === "hals") return { c, rand: [34, 36, 58], randb: z > .5 ? .14 : 0, typ: 0, franse: .65, breit: .22, heb: .08, kehle: auf(-1.2, -2.2, y) };
  return { c, rand: [42, 42, 52], randb: teil === "ruecken" ? .14 : .07, typ: 0, franse: .4, breit: .44, heb: .08 };
}
function farbeW({ teil, p, x, y, u, v, z, r }) {
  const DU = [44, 31, 24], BR = [80, 60, 46], HE = [112, 90, 72];
  if (teil === "kopf" || teil === "hals" && p[1] > 22.5 - .25 * (p[0] - 13)) {
    const grenze = .35 - (x < -2 ? .25 * (-2 - x) : 0) + (r - .5) * .35, hell = auf(grenze + .25, grenze - .25, y) * auf(-5.8, -4.4, x + .25 * y) * auf(3.2, 2.0, x);
    const c = V.mi(V.mi([48, 33, 25], DU, z), V.mi([196, 180, 158], [214, 200, 178], z), hell);
    return { c, typ: 0, franse: .65, breit: .22, heb: .08, kehle: auf(-1.2, -2.2, y) };
  }
  const brust = auf(4.4, 5.6, u);
  return { c: V.mi(V.mi(DU, BR, z), HE, brust * .5 + auf(-.4, -.8, v) * .4), typ: 0, rand: HE, randb: .15, franse: .4, breit: .44, heb: .1 };
}
const schnabelfarbe = erpel ? ({ t, h, w }) => { const g = auf(.34, .44, t) * auf(.82, .72, t) * auf(.1, .35, h) * auf(.92, .72, w); return V.mi([22, 20, 22], [246, 178, 24], g); } : ({ t }) => V.mi([52, 52, 54], [34, 32, 32], t);
const F = erpel ? { hs: [20, 19, 22], unter: [66, 62, 64], arm: [15, 15, 18], gross: [15, 15, 18], deck: [17, 17, 20], schirm: [16, 16, 19], schulter: [17, 17, 20], rand: [44, 44, 54], randst: .4, schwanz: [20, 19, 22], bauch: [.02, .02, .022] }
  : { hs: [52, 40, 32], unter: [110, 96, 84], arm: [50, 36, 28], gross: [62, 46, 34], deck: [68, 50, 38], schirm: [58, 42, 32], schirmrand: [96, 76, 58], schulter: [70, 52, 40], rand: [120, 98, 78], randst: .5, schwanz: [56, 42, 34], bauch: [.12, .08, .055] };
return { name: "Trauerente", laenge_cm: erpel ? 48 : 45, spannweite_cm: 84, mcm: 0.1746,
  ...schwimmer({ farbe: erpel ? farbeE : farbeW, schnabelfarbe, taucht: true, saat: 44, wl: 11.8,
    kopfmitte: [13.8, 28.6], kopf: 1.05, halsdick: 1.12,
    kopfkugeln: [{ m: [6.2, 34.6, 0], r: [3.2, 2.7, 2.5], k: 1.5 }],
    /* Höcker */ ...(erpel ? { kuppeln: [{ m: [10.2, 33.62, 0], r: [1.4, .86, .95], w: -.38, farbe: [20, 18, 21] }] } : {}),
    auge: .52, augenort: [7.4, 34.35], iris: [52, 30, 18], pupille: .65, ...(erpel ? { ring: [214, 150, 30], ringbreit: .75 } : {}),
    schnabelform: { x: 9.0, lang: 6.4, ab: 9.8, kante: [[0, 0], [.45, -.5], [1, -.95]], oben: [[0, 2.0], [.2, 1.6], [.5, .95], [.8, .65], [1, .42]], unten: [[0, 1.0], [.4, .65], [1, .25]], breit: [[0, 1.35], [.35, 1.2], [.7, 1.18], [1, 1.0]] }, winkel: 9.1, lippe: [30, 26, 26],
    spann: 46, arm: .86, hand: 1.03, tief: .6, schwanz: 11.5, schwanzrichtung: [-.93, .37], schwanzbreit: .95, stufe: .3, faecher: 34,
    beinfarbe: erpel ? [52, 44, 40] : [96, 80, 56], gewichte: { gruendeln: 0, picken: 0, tauchen: 4, fluegelschlagen: .7 } }, kleid),
  glsl: glsl(F) };
};

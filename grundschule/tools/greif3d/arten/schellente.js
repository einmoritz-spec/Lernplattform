/* Schellente. Gerüst _schwimmer.js, Muster _meerenten.js. Großer dreieckiger Kopf mit hohem Scheitel, kurzer Schnabel, gelbes Auge. Erpel: schwarzgrüner Kopf, runder weißer Fleck am Schnabelansatz,
   weiße Brust und Flanken, schwarzer Rücken, weiße Schulterfedern mit schwarzen Schrägstrichen. Weibchen: schokoladenbrauner Kopf, weißer Halsring, grauer Körper, Schnabelspitze orangegelb.
   Kleider: "" Erpel, "w" Weibchen, "schlicht" Erpel im Schlichtkleid (wie Weibchen, Kopf dunkler, Andeutung des Flecks, Schnabel dunkel) */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js"), { glsl, schulterfedern } = require("./_meerenten.js");
module.exports = kleid => {
const erpel = !kleid, schl = kleid === "schlicht";
const SZ = [18, 19, 22], WS = [236, 235, 230];
const fleck = (x, y) => Math.hypot((x - 1.25) / .95, (y + 1.35) / 1.1);
function farbeE({ teil, p, x, y, u, v, z, r }) {
  if (teil === "kopf" || teil === "hals" && p[1] > 23.6 - .25 * (p[0] - 13)) {
    if (fleck(x, y) < 1) return { c: [240, 239, 234], typ: 0, franse: .25, breit: .3, heb: 0 };
    const c = V.mi(V.mi([8, 20, 17], [16, 40, 30], z), [34, 22, 46], auf(-.5, -3, y) * .5 + auf(0, -3, x) * .25);
    return { c, rand: V.mi([28, 96, 62], [42, 40, 80], r), randb: z > .4 ? .16 : 0, typ: 0, franse: .6, breit: .24, heb: .08, kehle: auf(-1.2, -2.2, y) };
  }
  if (teil === "steiss" || teil === "buerzel" || u < 1.3) return { c: V.mi(SZ, [34, 35, 38], z), typ: 0, franse: .35, breit: .42, heb: .06 };
  if (teil === "ruecken") return { c: V.mi(SZ, [30, 31, 36], z), typ: 0, franse: .35, breit: .42, heb: .08 };
  if (teil === "hose") return { c: V.mi(WS, [200, 198, 192], z), franse: .6, breit: .34, heb: .12, typ: 0 };
  return { c: V.mi(WS, [218, 216, 210], z), typ: 0, franse: .5, breit: .44, heb: .06 };
}
function farbeW({ teil, p, x, y, u, v, z, r }) {
  const BR = schl ? [42, 28, 24] : [76, 50, 38], GR = [112, 110, 112], HG = [176, 174, 172];
  if (teil === "kopf" || teil === "hals") {
    const h = p[1] + .25 * (p[0] - 13) + (z - .5) * .2;
    if (h > 24.6) { if (schl && fleck(x, y) < .9) return { c: V.mi([180, 170, 160], BR, z * .5), typ: 0, franse: .4, breit: .28, heb: 0 };
      return { c: V.mi(V.mi(BR, V.m(BR, .72), z), V.m(BR, .7), auf(.2, 1.8, y)), typ: 0, franse: .7, breit: .22, heb: .12, kehle: auf(-1.2, -2.2, y) }; }
    if (h > 22.6) return { c: [228, 226, 220], typ: 0, franse: .5, breit: .34, heb: .06 };
    return { c: V.mi(GR, HG, z), typ: 0, franse: .5, breit: .3, heb: .08 };
  }
  if (teil === "steiss" || teil === "buerzel" || u < 1.2) return { c: V.mi([44, 40, 40], [62, 58, 58], z), typ: 0, franse: .35, breit: .42, heb: .06 };
  if (teil === "ruecken") return { c: V.mi([58, 56, 60], [76, 72, 76], z), typ: 0, rand: [110, 108, 110], randb: .15, franse: .3, breit: .44, heb: .1 };
  const bauch = auf(-.45, -.85, v), c = V.mi(V.mi(GR, HG, z * .6 + .4 * auf(4.6, 5.6, u)), [226, 224, 218], bauch);
  return { c, typ: 0, rand: HG, randb: .2, franse: .5, breit: .44, heb: .1 };
}
const schnabelfarbe = erpel ? ({ t }) => V.mi([26, 27, 30], [16, 16, 18], t) : schl ? ({ t }) => V.mi([44, 40, 40], [30, 28, 28], t) : ({ t, oben }) => { const g = auf(.56, .66, t) * auf(.95, .89, t); return V.mi([52, 46, 44], [226, 156, 36], oben ? g : g * .3); };
const F = erpel ? { hs: [24, 24, 27], unter: [60, 58, 60], arm: [24, 24, 28], spiegel: [WS, 3, 12], gross: WS, deck: WS, schirm: [20, 20, 24], schulter: [18, 19, 23], schulterunten: WS, kante: .75, linie: [20, 21, 25], lang: WS, schwanz: [58, 58, 62], bauch: [.6, .6, .58] }
  : { hs: [34, 31, 32], unter: [70, 66, 66], arm: [36, 34, 36], spiegel: [WS, 3, 10], gross: [222, 220, 215], deck: [70, 67, 72], schirm: [52, 48, 52], schirmrand: [88, 84, 88], schulter: [80, 76, 80], rand: [126, 122, 124], randst: .6, schwanz: [66, 62, 62] };
const art = { name: "Schellente", laenge_cm: 46, spannweite_cm: 72, mcm: 0.201,
  ...schwimmer({ farbe: erpel ? farbeE : farbeW, schnabelfarbe, taucht: true, saat: 41, wl: 12.3,
    kopfmitte: [13.7, 28.3], kopf: erpel ? 1.14 : 1.08, halsdick: 1.08,
    /* hoher, dreieckiger Scheitel */ kopfkugeln: [{ m: [5.3, 36.0, 0], r: [2.3, 2.5, 2.0], k: 1.7 }, { m: [3.9, 34.2, 0], r: [2.7, 2.8, 2.3], k: 1.4 }, { m: [8.3, 34.0, 0], r: [1.7, 1.3, 1.5], k: 1.0 }],
    auge: .6, augenort: [7.4, 34.4], iris: erpel ? [240, 188, 24] : [236, 208, 70], pupille: .42,
    schnabelform: { x: 9.0, lang: 5.4, ab: 9.7, kante: [[0, 0], [.4, -.42], [1, -.95]], oben: [[0, 1.9], [.2, 1.65], [.45, 1.15], [.75, .72], [1, .42]], unten: [[0, .95], [.4, .6], [1, .22]], breit: [[0, 1.3], [.35, 1.05], [.7, .88], [1, .7]] }, winkel: 9.0, lippe: [24, 22, 22],
    breit: erpel ? 1 : .96, vh: { schlaf: { kd: 2.75, kn: -.45, hv: -7.0, hh: -3.4, hs: 1.9 } }, spann: 42, arm: .8, hand: .94, tief: .58, schwanz: 10, schwanzrichtung: [-.99, .10],
    beinfarbe: erpel ? [224, 140, 36] : [208, 140, 46], gewichte: { gruendeln: 0, picken: 0, tauchen: 4, schwimmen: 5 } }, kleid),
  glsl: glsl(F) };
if (!erpel) return art;
/* ruhiges weißes Feld über dem angelegten Flügel, schwarzer Rücken, darauf wenige klare Schrägstriche von vorn oben nach hinten unten */
const feld = [-.05, .25, .55, .85].flatMap((w, r) => [4.5, 9.0, 13.0, 16.0].map((u, k) => ({ a: [u + r * .4, w], b: [u + 5.5 + r * .4, w + .02], h: .88 + .006 * k + .004 * r, B: 1.3, i: 7 })));
const ruecken = [1.3, 1.5].flatMap(w => [4.0, 9.0, 14.0, 18.5].map(u => ({ a: [u, w], b: [u + 6.5, w], h: .94, B: 1.3, i: 9 })));
return schulterfedern(art, [...feld, ...ruecken, ...[5.0, 8.0, 11.0, 14.0].map(u => ({ a: [u, 1.15], b: [u + 6.0, .35], h: 1.35, B: .42, i: 9 }))]);
};

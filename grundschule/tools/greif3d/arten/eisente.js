/* Eisente. Gerüst _schwimmer.js, Muster _meerenten.js. Kleine Meerente mit kleinem rundem Kopf, kurzem Schnabel und beim Erpel zwei sehr langen Schwanzspießen (darum bezug_cm 40: der Rumpf bleibt groß).
   Erpel im Winter: überwiegend weiß, graubraunes Gesicht, großer dunkler Wangenfleck, schwarzbraune Brust und Rückenmitte, lange silbrige Schulterfedern, dunkle Flügel, Schnabel schwarz mit rosa Binde.
   Weibchen im Winter: weißes Gesicht, dunkler Scheitel und Wangenfleck, brauner Rücken, weißer Bauch, grauer Schnabel. Kleider: "" Erpel, "w" Weibchen */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js"), { glsl, schulterfedern } = require("./_meerenten.js");
module.exports = kleid => {
const erpel = !kleid;
const DU = [38, 26, 22], SZ = [22, 19, 20], WS = [240, 239, 234];
const band = p => p[0] + .28 * (p[1] - 16) - 6.2;
function farbeE({ teil, p, x, y, u, v, z, r }) {
  if (teil === "kopf" || teil === "hals" && p[1] > 21.8 - .25 * (p[0] - 13)) {
    const wange = Math.hypot((x + 3.0 + .25 * y) / 1.7, (y + 2.4) / 2.1), gesicht = Math.hypot((x - .2) / 3.0, (y + .35) / 1.85);
    if (wange < 1 + (r - .5) * .2) return { c: V.mi(DU, [60, 40, 30], z), typ: 0, franse: .5, breit: .24, heb: .05 };
    let c = V.mi(WS, [226, 224, 218], z); if (gesicht < 1.25) c = V.mi(c, [164, 148, 134], auf(1.25, .75, gesicht));
    if (Math.hypot(x / .8, y / .62) < 1) c = WS;
    return { c, typ: 0, franse: .65, breit: .24, heb: .08, kehle: auf(-1.2, -2.2, y) };
  }
  if (teil === "hals") return { c: V.mi(WS, [224, 222, 216], z), typ: 0, franse: .5, breit: .34, heb: .06 };
  if (teil === "hose") return { c: WS, typ: 0, franse: .6, breit: .34, heb: .12 };
  /* Brustband */
  if (band(p) > 0 && p[0] > 3) return p[1] > 22.6 - .25 * (p[0] - 10) ? { c: WS, typ: 0, franse: .5, breit: .36, heb: .06 } : { c: V.mi(DU, SZ, z), typ: 0, franse: .4, breit: .42, heb: .08 };
  if (teil === "buerzel" || teil === "ruecken") return { c: V.mi(SZ, DU, z), typ: 0, franse: .35, breit: .44, heb: .08 };
  if (teil === "steiss") return { c: WS, typ: 0, franse: .4, breit: .42, heb: .06 };
  return { c: V.mi(V.mi(WS, [204, 204, 204], auf(-.2, .3, v)), [222, 222, 220], z * .5), typ: 0, franse: .5, breit: .44, heb: .06 };
}
function farbeW({ teil, p, x, y, u, v, z, r }) {
  const BR = [82, 60, 44], HB = [148, 122, 100];
  if (teil === "kopf" || teil === "hals" && p[1] > 23.4 - .25 * (p[0] - 13)) {
    const wange = Math.hypot((x + 3.0) / 1.7, (y + 2.3) / 1.6), scheitel = y - .12 * Math.abs(x + 1) - (x > .5 ? .25 * (x - .5) : 0);
    let c = V.mi(WS, [220, 216, 208], z);
    if (wange < 1.3) c = V.mi(c, [78, 60, 48], auf(1.3, .7, wange));
    if (scheitel > .75 + (r - .5) * .3) c = V.mi([60, 44, 36], [82, 62, 48], z);
    return { c, typ: 0, franse: .65, breit: .24, heb: .08, kehle: auf(-1.2, -2.2, y) };
  }
  if (teil === "steiss") return { c: WS, typ: 0, franse: .4, breit: .42, heb: .06 };
  if (teil === "buerzel" || teil === "ruecken") return { c: V.mi([54, 38, 28], BR, z), typ: 0, rand: HB, randb: .18, franse: .3, breit: .44, heb: .1 };
  if (teil === "hals" || u > 4.6 && p[1] > 16) return { c: V.mi([132, 112, 98], [188, 176, 164], z * .5 + .5 * auf(23, 17, p[1])), typ: 1, mc: [96, 76, 62], w: 1, franse: .5, breit: .42, heb: .08 };
  return { c: V.mi(WS, [214, 210, 202], z), typ: 0, franse: .5, breit: .44, heb: .06 };
}
const schnabelfarbe = erpel ? ({ t }) => V.mi([28, 24, 26], [222, 130, 130], auf(.34, .44, t) * auf(.80, .72, t)) : ({ t }) => V.mi([98, 104, 106], [40, 40, 42], auf(.75, .9, t));
const F = erpel ? { hs: [34, 24, 22], unter: [72, 58, 52], arm: [62, 40, 30], gross: [30, 22, 22], deck: [28, 22, 22], schirm: [190, 190, 192], schirmrand: [222, 222, 222], schulter: [212, 212, 214], schulterunten: [196, 196, 200], lang: [122, 122, 132], schwanz: [232, 232, 230], mitte: [20, 18, 20], bauch: [.62, .62, .6] }
  : { hs: [40, 28, 22], unter: [86, 70, 60], arm: [78, 52, 34], gross: [56, 38, 28], deck: [66, 46, 32], schirm: [58, 40, 30], schirmrand: [136, 108, 82], schulter: [86, 62, 44], rand: [164, 136, 108], randst: .8, schwanz: [190, 182, 170], mitte: [56, 44, 38], bauch: [.62, .6, .56] };
const art = { name: "Eisente", laenge_cm: erpel ? 52 : 40, bezug_cm: 40, spannweite_cm: 76, mcm: 0.2028,
  ...schwimmer({ farbe: erpel ? farbeE : farbeW, schnabelfarbe, taucht: true, saat: 43, wl: 12.0, laenge: ({ p, kopf, L }) => erpel && kopf < .5 && Math.abs(band(p)) < .7 ? Math.min(L, .85) : L,
    kopfmitte: [13.7, 28.4], kopf: 1.06,
    /* runder, hoher Kopf mit steiler Stirn */ kopfkugeln: [{ m: [6.0, 35.0, 0], r: [3.0, 2.6, 2.4], k: 1.5 }],
    auge: .55, augenort: [7.45, 34.25], iris: erpel ? [176, 84, 34] : [92, 50, 28], pupille: .55,
    schnabelform: { x: 9.0, lang: 5.0, ab: 9.7, kante: [[0, 0], [.5, -.5], [1, -.85]], oben: [[0, 1.75], [.2, 1.5], [.5, 1.05], [.8, .78], [1, .5]], unten: [[0, 1.0], [.4, .68], [1, .28]], breit: [[0, 1.35], [.4, 1.12], [.75, 1.0], [1, .82]] }, winkel: 9.0, lippe: [40, 34, 34],
    spann: 46, arm: .86, hand: 1.04, tief: .62, schwanz: erpel ? 10 : 9.5, spiess: erpel ? 16 : 3, schwanzrichtung: [-.93, .37], schwanzbreit: 1.4,
    beinfarbe: [120, 124, 130], gewichte: { gruendeln: 0, picken: 0, tauchen: 4, fluegelschlagen: .7 } }, kleid),
  glsl: glsl(F) };
const BIEGUNG = .15;
if (!erpel) return art;
/* Spieße: am Ansatz breit, dann leicht nach oben gebogen */
const SF = art.sw.federn;
for (const fe of SF.filter(x => x.k === 0)) { SF.push({ ...fe, L: 17, B: 1.35, bi: .05, zz: fe.zz + .01 }); fe.bi = BIEGUNG; fe.B = .95; }
/* lange graue Schulterfedern hängen spitz über die Flanke */
return schulterfedern(art, [[5.0, 1.0, 17.0, -.3], [6.5, 1.15, 20.0, -.05], [8.5, 1.25, 22.5, .35], [4.5, .65, 14.0, -.55]].map(([u, w, u1, w1], n) => ({ a: [u, w], b: [u1, w1], h: 1.3 + .02 * n, B: .95, i: 7 })));
};

/* Schwanzmeise (weißköpfig, caudatus). Gemeinsames Gerüst in _singvogel.js: flauschiger Federball mit rein weißem Kopf, winzigem schwarzem Stummelschnabel, gelbem Lidring, sehr langem schmalem
   Stufenschwanz (schwarz mit weißen Außenfahnen), schwarzem Nacken- und Rückenband, rosabraunen Schultern, schwarzen Flügeln mit weißen Säumen, weißer, hinten rosiger Unterseite.
   bezug_cm: 54 Einheiten sind 10,8 cm, damit der Rumpf wie bei den anderen Meisen gebaut ist und nur der Schwanz herausragt */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const WEISS = [240, 239, 235], SCHATTEN = [224, 222, 220], SCHW = [30, 28, 33], ROSA = [156, 108, 102], HAUCH = [200, 160, 152];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: 1, breit: .26, heb: .2, ...extra });
const weiss = (z, extra) => feder(V.mi(WEISS, SCHATTEN, z * z * z), extra);
/* x, y vom Auge aus im Kopfmaß */
function kopffarbe({ x, y, z, r, q }) {
  const n = (r - .5) * .7;
  /* schwarzer Nackenstreif: hinter der weißen Haube, läuft breiter auf den Rücken */
  const nacken = auf(-3.0, -4.6, x - .12 * y + n * 1.6) * auf(-2.8, -1.6, y + n * 1.5) * auf(3.0, 1.8, q + n * 1.5);
  if (nacken > .5 + (z - .5) * .7) return feder(V.mi([46, 40, 44], [92, 82, 82], (1 - nacken) * 1.6), { breit: .2, heb: .2 });
  return weiss(z, { breit: .2, heb: .18, kehle: auf(-2.4, -3.2, y) });
}
const ruecken = ({ u, v, z, r, p }) => { const q = Math.abs(p[2]) + (r - .5) * 1.4;
  if (q < 3.6 + 1.0 * auf(4.5, 6.5, u) && u > 2.2 + (r - .5)) return feder(V.mi(SCHW, [46, 40, 46], z), { breit: .3 });
  if (u < 2.0) return feder(V.mi([60, 46, 50], SCHW, z), { breit: .34 });
  return feder(V.mi(ROSA, [132, 90, 88], z), { breit: .32 }); };
const unten = ({ u, z, r, v }) => { const h = auf(5.0, 2.2, u + 1.2 * (r - .5)) * auf(.45, -.1, v); let c = V.mi(WEISS, SCHATTEN, z * z); c = V.mi(c, HAUCH, h * (.55 + .6 * z)); return feder(c, { breit: .22, heb: .26, kehle: auf(5.6, 6.6, u) }); };
const hose = ({ z }) => feder(V.mi([206, 186, 180], [180, 150, 144], z), { breit: .3 });
const steiss = ({ z }) => feder(V.mi(HAUCH, [220, 196, 190], z), { breit: .3, heb: .2 });
const buerzel = ({ z }) => feder(V.mi([70, 52, 54], SCHW, z), { breit: .34, heb: .08 });
const borste = ({ z }) => feder(V.mi([238, 232, 222], [208, 188, 160], z), { breit: .12, heb: .05 });
const SF = [34, 31, 36], AF = { c: [36, 33, 38], aussen: WEISS, aussenstark: .92, spitze: WEISS };
const GLSL = vogel.fluegel({
  hand: { c: [46, 42, 46], kante: [118, 108, 108], kantebreit: .2 }, arm: { c: [40, 37, 41], kante: [226, 222, 216], kantebreit: .28, kanteab: .2 },
  schirm: { c: [42, 38, 42], saum: WEISS, saumbreit: .3 }, handdecken: { c: SF }, daumen: { c: SF }, grosse: { c: SF, kante: [214, 208, 204], kantebreit: .14 }, mittlere: { c: SF }, kleine: { c: SF },
  schulter: { c: ROSA, streu: .14, nach: undefined }, buerzel: { c: [64, 48, 52] }, unter: { c: [224, 220, 216] },
  schwanz: { alle: { c: [30, 29, 34] }, innen: { c: [28, 27, 32] }, 3: { ...AF, spitzelang: .16 }, 4: { ...AF, spitzelang: .22 }, aussen: { ...AF, spitzelang: .28 } }, schwanzunter: { c: [70, 68, 74] }
}, { bauch: [.55, .50, .48] });
const art = vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 3,
    kopf: 1.82, kopfmitte: [8.6, 24.6], kopfhoch: 1.0, kopfbreit: 1.08, kehle: .8, kopfweit: [6, 4], winkel: 9.55, aufrecht: 10, augenort: [8.0, 33.0], auge: 1.12, iris: [30, 18, 14], pupille: .8, ring: [184, 142, 56], ringaussen: [206, 180, 124], ringbreit: .28,
    feder: 1.5, kopffeder: .9,
    achse: [[-10.0, 10.6, 2.0, 2.6, 2.4], [-8.0, 11.6, 4.4, 5.2, 4.9], [-5.2, 12.6, 7.0, 7.8, 7.4], [-1.8, 13.9, 8.9, 9.4, 9.2], [1.6, 15.5, 9.8, 10.2, 9.8], [4.3, 17.5, 9.6, 10.0, 9.7], [6.0, 19.7, 9.0, 8.8, 8.8], [7.0, 22.0, 8.0, 7.2, 7.6]], bug: [6.4, 18.6],
    sk: { HUEFTE: [.4, 11.4], KNIE: [2.4, 8.0, 3.6], FERSE: [-1.6, 5.4, 3.0] },
    schnabelform: { x: 9.3, lang: 1.85, hoch: .86, tief: .62, dick: .62, first: 1.5, kinn: 1.3, haken: .2 }, horn: [32, 30, 36], spitz: [22, 20, 24], lippe: [204, 188, 184], rachen: [150, 100, 100], borsten: .6,
    flbreit: 1.6, spann: 42, hand: .8, schwanz: 43, schwanzbreit: 1.35, stufe: .55, faecher: 30, sdeck: 7.5, beinfarbe: [60, 50, 50], lauf: .34,
    ansichten: { seite: [0, 3, [-12, 15, 0], 40, {}], links: [180, 3, [-12, 15, 0], 40, {}], schraeg: [38, 6, [-10, 15, 0], 36, { kd: -.2 }] },
    vh: { lied: "fein", singen: { offen: .22 }, rufen: { offen: .18 }, flink: 3, picken_ast: 1.2, bogenflug: .7, schwanzzucken: 2, fluegelzucken: .5 } }, kleid);
return { name: "Schwanzmeise", laenge_cm: 14.5, spannweite_cm: 17, bezug_cm: 10.8, mcm: 1.1034,
  ...art,
  glsl: GLSL };
};

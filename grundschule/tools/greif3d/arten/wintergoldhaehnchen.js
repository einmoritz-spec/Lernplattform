/* Wintergoldhähnchen. Gemeinsames Gerüst in _singvogel.js: winzige Federkugel mit großem Kopf, helles Feld rund ums große dunkle Auge, schwarze Scheitelseiten um den gelben Scheitel
   (Männchen in der Mitte orange), feiner schwarzer Nadelschnabel, moosgrüner Rücken, bräunlich weiße Unterseite, zwei weiße Flügelbinden mit schwarzem Fleck dahinter, gelbgrüne Säume,
   kurzer gekerbter Schwanz, bräunlich orange Beine.
   bau(kleid, abw) baut beide Goldhähnchen, das Sommergoldhähnchen gibt seine Kopfzeichnung und Farben als abw mit */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), vogel = require("./_singvogel.js");
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: 1, breit: .26, heb: .16, ...extra });
const SCHW = [26, 26, 20], WEISS = [238, 236, 218];
const bau = (kleid, abw) => {
const w = kleid === "w", F = { gesicht: [190, 182, 152], kopf: [150, 140, 100], ruecken: [118, 120, 52], ruecken2: [132, 134, 60], brust: [200, 188, 156], bauch: [216, 208, 182], flanke: [172, 160, 116], steiss: [208, 202, 172], buerzel: [142, 146, 58], saum: [172, 172, 62], ...abw.F };
const kopffarbe = o => abw.kopffarbe({ ...o, w, F });
const ruecken = ({ u, z, r, v }) => { let c = V.mi(V.mi(F.ruecken, F.ruecken2, z), F.kopf, auf(7.0, 8.0, u + (r - .5))); if (F.schulterfleck) c = V.mi(c, F.schulterfleck, auf(4.6, 5.6, u + (r - .5)) * auf(7.8, 6.8, u) * auf(.85, .6, v)); return feder(c, { breit: .3 }); };
const unten = ({ u, z, r, v }) => { let c = V.mi(F.brust, F.bauch, auf(4.0, 2.0, u + (r - .5))); c = V.mi(c, F.flanke, auf(-.55, .15, v) * auf(6.0, 4.6, u)); return feder(V.m(c, .96 + .08 * z), { heb: .24, kehle: auf(5.6, 6.6, u) }); };
const hose = ({ z }) => feder(V.mi(F.flanke, F.brust, z), { heb: .2 });
const steiss = ({ z }) => feder(V.mi(F.steiss, F.bauch, z), { breit: .34, heb: .1 });
const buerzel = ({ z }) => feder(V.mi(F.buerzel, F.ruecken2, z), { breit: .34, heb: .1 });
const borste = ({ z }) => feder(V.mi(F.gesicht, [96, 88, 62], z), { breit: .11, heb: .05 });
const DK = [44, 40, 30];
const GLSL = vogel.fluegel({
  hand: { c: [48, 44, 34], kante: F.saum, kantebreit: .28, kanteab: .2 }, arm: { c: SCHW, kante: [186, 182, 60], kantebreit: .32, kanteab: .5 },
  schirm: { c: [42, 38, 30], saum: [182, 176, 110], saumbreit: .14, spitze: WEISS, spitzelang: .16 }, handdecken: { c: DK }, daumen: { c: [62, 56, 44] },
  grosse: { c: [44, 40, 28], spitze: WEISS, spitzelang: .2 }, mittlere: { c: [78, 80, 36], spitze: WEISS, spitzelang: .17 }, kleine: { c: F.ruecken }, schulter: { c: F.ruecken2, streu: .06 }, buerzel: { c: F.buerzel }, unter: { c: [212, 208, 180] },
  schwanz: { alle: { c: [76, 70, 48], kante: [138, 138, 66], kantebreit: .26 } }, schwanzunter: { c: [150, 146, 116] }
}, { bauch: [.44, .40, .28] });
const art = vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: abw.saat + (w ? 1 : 0),
    kopf: 1.8, kopfmitte: [9.0, 23.8], kopfhoch: .9, kopfbreit: 1.08, kehle: .8, kopfweit: [6, 4], winkel: 9.5, ringbreit: .34, aufrecht: 6, augenort: [7.8, 33.0], auge: 1.2, iris: [34, 22, 16], pupille: .82, ring: abw.ring, feder: 1.3,
    achse: [[-10.2, 10.3, 1.9, 2.4, 2.3], [-8.0, 11.3, 4.2, 5.0, 4.6], [-5.1, 12.5, 6.7, 7.5, 7.1], [-1.8, 13.8, 8.5, 9.1, 8.7], [1.6, 15.4, 9.3, 9.7, 9.4], [4.2, 17.2, 9.3, 9.6, 9.2], [6.0, 19.3, 8.7, 8.4, 8.4], [7.2, 21.5, 7.7, 6.9, 7.3]], bug: [6.5, 18.4],
    sk: { HUEFTE: [.4, 11.4], KNIE: [2.4, 8.0, 3.2], FERSE: [-1.6, 5.2, 2.7], FUSS: [1.2, .5, 2.8] },
    schnabelform: { lang: 3.0, hoch: .46, tief: .36, dick: .38, first: 2.2, kinn: 1.3, haken: .08 }, horn: [34, 32, 30], spitz: [24, 22, 22], lippe: [92, 78, 58], borsten: .7,
    flbreit: 1.6, spann: 42, hand: .82, schwanz: 17.5, schwanzbreit: 1.45, stufe: -.14, beinfarbe: [134, 100, 66], lauf: .27, fuss: 1.05,
    vh: { lied: "fein", singen: { offen: .25 }, flink: 3, picken_ast: 1.6, bogenflug: .6, fluegelzucken: 1.5, schlag: 14 } }, kleid);
return { name: abw.name, laenge_cm: 9, spannweite_cm: 14, mcm: 1.7778,
  ...art,
  glsl: GLSL };
};
/* x, y vom Auge aus im Kopfmaß, q Abstand von der Mitte */
function kopffarbe({ x, y, z, r, q, w, F }) {
  const n = (r - .5) * .3, kurz = { breit: .22, heb: .1 };
  const h = y - .08 * x + n * .6;
  if (h > 1.65 && x > -3.6 + n && x < 2.3 && (q < 1.45 + n * .6 || h > 1.95)) {
    if (q < 1.45 + n * .6) return feder(!w && q < .6 + n * .4 && x < .6 ? V.mi([244, 118, 20], [250, 140, 24], z) : V.mi([250, 204, 22], [252, 222, 50], z), { ...kurz, heb: .3 });
    return feder(V.mi(SCHW, [44, 42, 28], z), { ...kurz, breit: .25 });
  }
  const e = Math.hypot(x, y * 1.1) + n;
  let c = V.mi(F.kopf, [132, 130, 84], z * .6);
  c = V.mi(c, F.gesicht, auf(3.0, 1.8, e));
  c = V.mi(c, [226, 222, 200], auf(2.05, 1.45, e));
  /* Zügel und schmaler Bartstreif */
  if (x > 0 && Math.abs(y + .08 + .06 * x) < .24 + n * .2 && x > .9) c = V.mi(c, [106, 94, 66], .65);
  { const t = Math.max(0, Math.min(1, (2.0 - x) / 2.2)), b = y - (-.5 - 1.0 * t); if (x > -.2 && x < 2.3 && Math.abs(b) + n * .3 < .24) c = V.mi(c, [106, 94, 66], .7); }
  c = V.mi(c, F.brust, auf(-1.9, -3.2, y + n));
  return feder(c, { ...kurz, kehle: auf(-2.2, -3, y) });
}
module.exports = kleid => bau(kleid, { name: "Wintergoldhähnchen", saat: 8, ring: [88, 74, 52], F: {}, kopffarbe });
module.exports.bau = bau;

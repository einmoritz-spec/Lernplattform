/* Ringdrossel der Alpen (alpestris): Körper der Amsel, etwas langflügeliger. Mattschwarz mit breitem weißem Halbmond auf der Brust,
   Unterseite hell geschuppt, helle Säume an den Schwingen, gelber Schnabel mit dunkler Spitze. Weibchen ("w") brauner, Halbmond schmal und schmutzig. */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), { bauen, feder } = require("./amsel.js");
module.exports = kleid => {
const w = kleid === "w";
const DK = w ? [72, 58, 48] : [30, 28, 30], HL = w ? [86, 71, 59] : [46, 43, 45], SCHUPPE = w ? [168, 152, 134] : [158, 154, 150], MOND = w ? [188, 172, 150] : [240, 238, 232];
const dk = z => V.mi(DK, HL, z);
/* Halbmond nur vorn auf der Brust: in der Mitte breit und tief, die spitzen Enden seitlich hochgebogen; 1 darin */
const mond = (p, r) => { const x = p[0], z = Math.abs(p[2]) / 5.6, mitte = 18.0 + 3.6 * z * z, halb = (w ? 1.25 : 1.75) * Math.max(0, 1 - z * z * z); return auf(.45, -.2, Math.abs(p[1] + (r - .5) * .6 - mitte) - halb) * auf(1.05, .85, z) * auf(7.0, 9.0, x); };
const weiss = (m, z, r, extra = {}) => feder(V.mi(MOND, w ? [150, 134, 114] : [214, 212, 208], z * z), { franse: .85, breit: .24, ...(w && z > .45 ? { randb: .2, rand: [132, 114, 96] } : {}), ...extra });
/* Schuppe: dunkle Feder mit hellem Rand; st 0..1 Anteil und Breite */
const schuppe = (z, st, extra = {}) => feder(dk(z), { randb: .05 + .17 * st, rand: V.mi(HL, SCHUPPE, auf(0, .7, st) * (.6 + .4 * z)), franse: .55, breit: .28, ...extra });
const kopffarbe = ({ p, y, z, r }) => { if (mond(p, r) > .5) return weiss(1, z, r, { breit: .2 }); return feder(dk(z), { franse: .8, breit: .19, randb: w && y < -1.6 ? .2 : .05, rand: w ? [160, 144, 124] : [52, 50, 54], kehle: auf(-2.0, -2.8, y) * .5 }); };
const S = {
  kopffarbe,
  ruecken: ({ z }) => feder(dk(z), { randb: .1, rand: w ? [112, 96, 80] : [76, 72, 74], franse: .7 }),
  unten: ({ p, u, v, z, r }) => { if (mond(p, r) > .5) return weiss(1, z, r); return schuppe(z, auf(.55, -.2, v) * mi(.55, 1, auf(6.5, 4.5, u)), { kehle: auf(5.6, 6.6, u) * .5 }); },
  hose: ({ z }) => schuppe(z, .7, { franse: 1, breit: .2 }), steiss: ({ z }) => schuppe(z, 1), buerzel: ({ z }) => feder(dk(z), { franse: .6 }),
  iris: [46, 28, 16], pupille: .66, ring: w ? [150, 128, 104] : [96, 82, 72], ringbreit: .34, augeextra: { glanz: .8 },
  schnabelfarbe: (t, h, oben) => V.mi(w ? (oben ? [170, 126, 58] : [206, 156, 70]) : (oben ? [236, 176, 44] : [244, 192, 62]), [52, 40, 32], auf(.62, .92, t) + (oben ? auf(.6, 1, h) * auf(.15, .6, t) * (w ? .7 : .45) : 0)),
  lippe: [216, 156, 56], rachen: [218, 146, 62], beinfarbe: w ? [98, 74, 58] : [84, 64, 52],
  vh: { lied: "floete", flink: 2, schlag: 9.5, bogenflug: .2, schwanzzucken: 2, fluegelzucken: 2, schwanzwippen: .5 },
  flz: .8, hand: .76, schwanz: 19.8, stufe: .08, lauf: .95
};
const F = w ? { hand: [76, 61, 50], handS: [146, 130, 112], arm: [74, 60, 49], armS: [170, 154, 134], schirm: [74, 60, 49], schirmS: [166, 148, 128], deck: [70, 56, 46], deckS: [164, 148, 130], deckT: [178, 162, 142], klein: [78, 63, 52], unter: [146, 130, 114], schwinge: [132, 118, 104], schwanz: [58, 46, 38], schwanzS: [98, 84, 72] }
  : { hand: [44, 40, 40], handS: [140, 132, 128], arm: [44, 40, 41], armS: [188, 182, 176], schirm: [42, 39, 40], schirmS: [162, 156, 152], deck: [38, 36, 37], deckS: [170, 164, 160], deckT: [186, 180, 174], klein: [36, 33, 35], unter: [118, 112, 108], schwinge: [112, 106, 102], schwanz: [30, 27, 29], schwanzS: [70, 66, 66] };
return bauen({ name: "Ringdrossel", laenge_cm: 25.5, spannweite_cm: 40, saat: 22, S, F }, kleid);
};

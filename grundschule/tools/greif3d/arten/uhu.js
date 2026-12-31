/* Uhu. Gerüst _eulen.js: mächtig und breit, flacher Scheitel, lange kräftige Federohren schräg nach außen, große orange Augen unter dunklen Brauen,
   heller Kehlfleck, obere Brust mit breiten dunklen Längsflecken, darunter feine Striche mit Querwellen, Zehen dick befiedert */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), eulen = require("./_eulen.js");
module.exports = kleid => {
const DU = [44, 30, 22], BR = [132, 96, 58], ROST = [180, 130, 72], BUFF = [204, 160, 100], HELL = [222, 192, 138];
const scheitel = ({ z, zz, q, y, s }) => { const k = zz(), mitte = auf(2.2, .8, q) * auf(2.5, 4.5, y); let c = V.mi(BR, ROST, z); if (s < 1.3) c = V.mi(c, [176, 148, 110], .5); if (k > .80) c = [200, 170, 126]; return { c, typ: k > .5 || mitte > .5 ? 1 : 2.3, mc: DU, w: mi(1.7, .9, mitte), franse: .75, breit: .27, heb: .14 }; };
const ruecken = ({ z, zz }) => ({ c: V.mi(BR, ROST, z), typ: zz() > .42 ? 1 : 2.3, mc: DU, w: 1.1, rand: [190, 150, 100], randb: .10, franse: .5, breit: .42, heb: .18 });
/* Kehlfleck weiß, darunter breite Tropfen, nach unten schmaler und mit Querwellen */
const unten = ({ u, v, z, r, zz, x, y, q }) => { const brust = auf(3.6, 5.2, u), k = zz(), kraft = zz();
  if (x > 1.5 && Math.hypot((y + 4.6 + (z - .5) * 1.2) / 1.5, q / 3.3) < 1) return { c: V.mi([236, 228, 212], HELL, z * .5), typ: 0, franse: .95, breit: .2, heb: .2 };
  let c = V.mi(BUFF, ROST, Math.min(.8, brust * .35 + auf(.45, .8, r) * .35)); c = V.mi(c, HELL, (1 - brust) * (.35 + .5 * z));
  const fleck = k < mi(.14, .62, brust), welle = !fleck && k > mi(.18, .80, brust);
  return { c, typ: fleck || k < .26 ? 1 : welle ? 2.3 : 0, mc: fleck ? V.mi([22, 16, 12], [48, 32, 20], z * .6) : [104, 74, 46], w: fleck ? mi(1.35, .65, kraft) * mi(2.2, 1, brust) : 3.4, randb: 0, franse: .8, breit: mi(.28, .38, brust * z), heb: .16 }; };
const hose = ({ z, zz }) => ({ c: V.mi([204, 172, 126], BUFF, z), typ: zz() > .75 ? 2.3 : 0, mc: [120, 90, 60], w: 3, franse: 1, breit: .24, heb: .2 });
const steiss = ({ z, zz }) => ({ c: V.mi(HELL, BUFF, z), typ: zz() > .55 ? 2.3 : 0, mc: [104, 74, 48], w: 3, franse: .8, breit: .26, heb: .12 });
const buerzel = ({ z }) => ({ c: V.mi(BR, ROST, z), typ: 2.3, mc: DU, w: 1.4, franse: .4, breit: .28, heb: .08 });
const art = eulen({ scheitel, ruecken, unten, hose, steiss, buerzel, saat: 12, gewichte: { rufen: 1.6, schlafen: 1.0 },
  schlank: 1.19, kopf: 1.03,
  kopfform: { breit: 9.0, hoch: 6.9, scheitel: 5.5, wange: .65, grat: .65 },
  schleier: { umriss: [[0, 3.6], [20, 4.6], [40, 5.8], [65, 6.6], [95, 6.6], [125, 6.0], [150, 5.2], [180, 4.6]], farben: [[158, 136, 108], [188, 168, 138]], ringe: .35, auge: [116, 88, 62], augeweit: .25, augestark: .4, rand: [50, 34, 24], randbreit: .08, saum: [184, 152, 110], saumstark: .3, bart: [200, 186, 164], borste: [[200, 188, 166], [124, 106, 84]] },
  striche: [ /* dunkle Brauen von der Schnabelwurzel schräg hinauf in die Federohren */ [[[.55, 2.6, .3], [1.6, 4.5, .8], [3.2, 5.7, .9], [4.8, 6.6, .55]], [46, 30, 20], .95],
    /* heller Bogen über dem Schnabel zwischen den Augen */ [[[.6, -1.4, .4], [.55, .8, .35], [.35, 2.6, .25]], [214, 200, 172], .9],
    /* dunkler Keil auf der Stirn */ [[[0, 3.4, .25], [0, 5.0, .6], [0, 7, .9]], [70, 48, 30], .8] ],
  rund: 1, augevor: .52, auge: 1.58, augenort: [.85, 3.1], augenrichtung: [.95, .05, .17], iris: [240, 128, 14], pupille: .45, ring: [34, 24, 18],
  schnabelform: { gross: 1.15, laenge: 1.05 }, horn: [66, 64, 64], spitz: [44, 42, 44], lippe: [90, 78, 68],
  ohren: { laenge: 7.3, ort: [1.6, 5.0, 4.9], richtung: [-.12, .74, .66], breit: 1.9, zahl: 13, farben: [[40, 27, 18], [128, 94, 62]] },
  fuss: 1.18, beinfarbe: [192, 162, 118], befiedert: { dick: .72, L: 2.6 }, kralle: [46, 36, 30],
  tarn: { dunkel: [46, 32, 22], braun: [134, 96, 58], hell: [196, 150, 90], weiss: [226, 196, 144], unten: [216, 182, 128], flecken: .35, baender: [6, 5, 5.5] },
  vh: { schlag: 2.2, rufen: { reihe: [[0, .42], [.55, .9]], offen: .12, kehle: 1.2 }, kopfdreh: 2.3 }
}, kleid);
return { name: "Uhu", laenge_cm: 66, spannweite_cm: 165, mcm: .1177, ...art };
};
